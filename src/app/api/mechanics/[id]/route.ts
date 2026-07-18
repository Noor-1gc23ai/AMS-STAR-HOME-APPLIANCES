import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, ok, serverError, badRequest, notFound } from "@/lib/api-auth";
import { z } from "zod";

const updateMechanicSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  phone: z.string().regex(/^[6-9]\d{9}$/).optional(),
  email: z.string().email().optional().or(z.literal("")),
  photo: z.string().url().optional(),
  skills: z.array(z.enum(["REFRIGERATOR", "WASHING_MACHINE", "MICROWAVE_OVEN"])).optional(),
  workingHours: z.record(z.unknown()).optional(),
  isActive: z.boolean().optional(),
  notes: z.string().optional(),
});

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const { id } = await params;
    const mechanic = await db.mechanic.findUnique({
      where: { id },
      include: {
        bookings: {
          where: { status: { in: ["CONFIRMED", "ASSIGNED", "EN_ROUTE", "IN_PROGRESS"] } },
          orderBy: { preferredDate: "asc" },
          take: 10,
        },
        availability: {
          where: { date: { gte: new Date() } },
          orderBy: { date: "asc" },
          take: 30,
        },
      },
    });

    if (!mechanic) return notFound("Mechanic not found");
    return ok(mechanic);
  } catch (err) {
    console.error("[GET /api/mechanics/[id]]", err);
    return serverError(err);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const { id } = await params;
    const body = await req.json();
    const parsed = updateMechanicSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const { workingHours, ...rest } = parsed.data;
    const mechanic = await db.mechanic.update({
      where: { id },
      data: {
        ...rest,
        email: rest.email || null,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ...(workingHours !== undefined ? { workingHours: workingHours as any } : {}),
      },
    });

    return ok(mechanic);
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2025") return notFound("Mechanic not found");
    console.error("[PATCH /api/mechanics/[id]]", err);
    return serverError(err);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const { id } = await params;
    // Soft delete — deactivate instead of removing
    await db.mechanic.update({ where: { id }, data: { isActive: false } });
    return ok({ message: "Mechanic deactivated" });
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2025") return notFound("Mechanic not found");
    console.error("[DELETE /api/mechanics/[id]]", err);
    return serverError(err);
  }
}
