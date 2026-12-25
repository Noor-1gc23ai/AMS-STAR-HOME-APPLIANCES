import { NextRequest } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdmin, badRequest, ok, serverError } from "@/lib/api-auth";

export const dynamic = "force-dynamic";

const DEFAULT_CATEGORIES = [
  { name: "Refrigerators", slug: "refrigerators", sortOrder: 1 },
  { name: "Washing Machines", slug: "washing-machines", sortOrder: 2 },
  { name: "Microwave Ovens", slug: "microwave-ovens", sortOrder: 3 },
  { name: "Spare Parts", slug: "spare-parts", sortOrder: 4 },
  { name: "Accessories", slug: "accessories", sortOrder: 5 },
] as const;

const DEFAULT_SETTINGS = [
  { key: "businessName", value: "AMS Star Home Appliances" },
  { key: "businessPhone", value: "8050195311" },
  { key: "businessWhatsApp", value: "+918050195311" },
  { key: "businessEmail", value: "noorullahmasih1098@gmail.com" },
  { key: "businessAddress", value: "Bengaluru, Karnataka - 560001" },
  { key: "tagline", value: "Bengaluru's Trusted Appliance Repair Specialists" },
  { key: "serviceChargeRefrigerator", value: "300" },
  { key: "serviceChargeWashingMachine", value: "350" },
  { key: "serviceChargeMicrowaveOven", value: "250" },
] as const;

const ENV_DEFINITIONS = [
  { key: "DATABASE_URL", group: "Core", required: true },
  { key: "SESSION_SECRET", group: "Core", required: true },
  { key: "NEXT_PUBLIC_APP_URL", group: "Core", required: true },
  { key: "CLOUDINARY_CLOUD_NAME", group: "Media Uploads", required: false },
  { key: "CLOUDINARY_API_KEY", group: "Media Uploads", required: false },
  { key: "CLOUDINARY_API_SECRET", group: "Media Uploads", required: false },
  { key: "RESEND_API_KEY", group: "Email", required: false },
  { key: "RESEND_FROM_EMAIL", group: "Email", required: false },
  { key: "GOOGLE_CLIENT_ID", group: "Google OAuth", required: false },
  { key: "GOOGLE_CLIENT_SECRET", group: "Google OAuth", required: false },
  { key: "TWILIO_ACCOUNT_SID", group: "WhatsApp", required: false },
  { key: "TWILIO_AUTH_TOKEN", group: "WhatsApp", required: false },
  { key: "TWILIO_WHATSAPP_FROM", group: "WhatsApp", required: false },
] as const;

const actionSchema = z.object({
  action: z.enum([
    "health_check",
    "seed_categories",
    "seed_settings",
    "cleanup_expired_resets",
    "revalidate_stats",
  ]),
});

async function getRecordCounts() {
  const [
    users,
    bookings,
    orders,
    products,
    categories,
    mechanics,
    offers,
    settings,
    notifications,
    passwordResets,
  ] = await Promise.all([
    db.user.count(),
    db.booking.count(),
    db.order.count(),
    db.product.count(),
    db.category.count(),
    db.mechanic.count(),
    db.offer.count(),
    db.setting.count(),
    db.notification.count(),
    db.passwordReset.count(),
  ]);

  return {
    users,
    bookings,
    orders,
    products,
    categories,
    mechanics,
    offers,
    settings,
    notifications,
    passwordResets,
  };
}

export async function GET(req: NextRequest) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const mem = process.memoryUsage();
    const runtime = {
      nodeVersion: process.version,
      environment: process.env.NODE_ENV ?? "unknown",
      platform: process.platform,
      uptimeSeconds: Math.floor(process.uptime()),
      memoryUsageMB: {
        rss: Math.round(mem.rss / (1024 * 1024)),
        heapUsed: Math.round(mem.heapUsed / (1024 * 1024)),
        heapTotal: Math.round(mem.heapTotal / (1024 * 1024)),
      },
      timestamp: new Date().toISOString(),
    };

    const envChecks = ENV_DEFINITIONS.map((def) => ({
      key: def.key,
      group: def.group,
      required: def.required,
      configured: Boolean(process.env[def.key]?.trim()),
    }));

    const dbStarted = Date.now();
    let database: {
      connected: boolean;
      latencyMs: number;
      error?: string;
      counts: Awaited<ReturnType<typeof getRecordCounts>> | null;
    };

    try {
      await db.$queryRaw`SELECT 1`;
      const counts = await getRecordCounts();
      database = {
        connected: true,
        latencyMs: Date.now() - dbStarted,
        counts,
      };
    } catch (dbErr) {
      database = {
        connected: false,
        latencyMs: Date.now() - dbStarted,
        error:
          process.env.NODE_ENV !== "production" && dbErr instanceof Error
            ? dbErr.message
            : "Database connection failed. Check DATABASE_URL and MySQL status.",
        counts: null,
      };
    }

    return ok({ runtime, database, envChecks }, 200, {
      "Cache-Control": "no-store",
    });
  } catch (err) {
    console.error("[GET /api/admin/system]", err);
    return serverError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const body = await req.json().catch(() => null);
    const parsed = actionSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest("Invalid maintenance action.");
    }

    const startedAt = Date.now();
    const { action } = parsed.data;

    switch (action) {
      case "health_check": {
        await db.$queryRaw`SELECT 1`;
        const latencyMs = Date.now() - startedAt;
        return ok({
          action,
          ok: true,
          message: `Database responded in ${latencyMs} ms.`,
          latencyMs,
          timestamp: new Date().toISOString(),
        });
      }

      case "seed_categories": {
        for (const cat of DEFAULT_CATEGORIES) {
          await db.category.upsert({
            where: { slug: cat.slug },
            update: {},
            create: { ...cat, isActive: true },
          });
        }
        const total = await db.category.count();
        return ok({
          action,
          ok: true,
          message: `Verified ${DEFAULT_CATEGORIES.length} default categories (total in DB: ${total}). Existing records were left unchanged.`,
          latencyMs: Date.now() - startedAt,
          timestamp: new Date().toISOString(),
        });
      }

      case "seed_settings": {
        for (const setting of DEFAULT_SETTINGS) {
          await db.setting.upsert({
            where: { key: setting.key },
            update: {},
            create: { ...setting },
          });
        }
        const total = await db.setting.count();
        return ok({
          action,
          ok: true,
          message: `Verified ${DEFAULT_SETTINGS.length} default settings (total in DB: ${total}). Custom values were preserved.`,
          latencyMs: Date.now() - startedAt,
          timestamp: new Date().toISOString(),
        });
      }

      case "cleanup_expired_resets": {
        const result = await db.passwordReset.deleteMany({
          where: {
            OR: [{ used: true }, { expiresAt: { lt: new Date() } }],
          },
        });
        return ok({
          action,
          ok: true,
          message: `Deleted ${result.count} expired or already-used password reset token(s).`,
          deletedCount: result.count,
          latencyMs: Date.now() - startedAt,
          timestamp: new Date().toISOString(),
        });
      }

      case "revalidate_stats": {
        const counts = await getRecordCounts();
        return ok({
          action,
          ok: true,
          message: "Refreshed database record counts.",
          counts,
          latencyMs: Date.now() - startedAt,
          timestamp: new Date().toISOString(),
        });
      }
    }
  } catch (err) {
    console.error("[POST /api/admin/system]", err);
    return serverError(err);
  }
}
