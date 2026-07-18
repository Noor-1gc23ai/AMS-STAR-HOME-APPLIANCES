import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, ok, serverError, badRequest } from "@/lib/api-auth";
import { z } from "zod";

const createMechanicSchema = z.object({
  name: z.string().min(2).max(100),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid phone number"),
  email: z.string().email().optional().or(z.literal("")),
  photo: z.string().url().optional(),
  skills: z.array(z.enum(["REFRIGERATOR", "WASHING_MACHINE", "MICROWAVE_OVEN"])).min(1),
  workingHours: z.object({
    mon: z.object({ start: z.string(), end: z.string(), enabled: z.boolean() }),
    tue: z.object({ start: z.string(), end: z.string(), enabled: z.boolean() }),
    wed: z.object({ start: z.string(), end: z.string(), enabled: z.boolean() }),
    thu: z.object({ start: z.string(), end: z.string(), enabled: z.boolean() }),
    fri: z.object({ start: z.string(), end: z.string(), enabled: z.boolean() }),
    sat: z.object({ start: z.string(), end: z.string(), enabled: z.boolean() }),
    sun: z.object({ start: z.string(), end: z.string(), enabled: z.boolean() }),
  }).optional(),
  notes: z.string().optional(),
});

const DEFAULT_WORKING_HOURS = {
  mon: { start: "09:00", end: "18:00", enabled: true },
  tue: { start: "09:00", end: "18:00", enabled: true },
  wed: { start: "09:00", end: "18:00", enabled: true },
  thu: { start: "09:00", end: "18:00", enabled: true },
  fri: { start: "09:00", end: "18:00", enabled: true },
  sat: { start: "09:00", end: "14:00", enabled: true },
  sun: { start: "09:00", end: "14:00", enabled: false },
};

export async function GET(req: NextRequest) {
  try {
    const { user, error } = requireAdmin(req);
    if (error) {
      // Public endpoint for availability checking — return active mechanics count only
      const count = await db.mechanic.count({ where: { isActive: true } });
      return ok({ count });
    }

    const mechanics = await db.mechanic.findMany({
      orderBy: { name: "asc" },
      include: {
        _count: { select: { bookings: true } },
      },
    });
    return ok(mechanics);
  } catch (err) {
    console.error("[GET /api/mechanics]", err);
    return serverError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const body = await req.json();
   const parsed = createMechanicSchema.safeParse(body);

if (!parsed.success) {
  console.log("========== ZOD ERROR ==========");
  console.log(parsed.error.flatten());
  return Response.json(parsed.error.flatten(), { status: 400 });
}

    const { workingHours, ...rest } = parsed.data;

    const mechanic = await db.mechanic.create({
      data: {
        ...rest,
        email: rest.email || null,
        workingHours: workingHours ?? DEFAULT_WORKING_HOURS,
      },
    });

    return ok(mechanic, 201);
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2002") {
      return badRequest("A mechanic with this phone number already exists");
    }
    console.error("[POST /api/mechanics]", err);
    return serverError(err);
  }
}
