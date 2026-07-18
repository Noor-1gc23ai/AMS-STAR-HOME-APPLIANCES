import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, badRequest, notFound, forbidden } from "@/lib/api-auth";
import { z } from "zod";

const updateAddressSchema = z.object({
  label: z.string().max(50).optional(),
  street: z.string().min(5).optional(),
  area: z.string().min(2).optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  pincode: z.string().regex(/^\d{6}$/).optional(),
  landmark: z.string().optional(),
  isDefault: z.boolean().optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { id } = await params;
    const existing = await db.address.findUnique({ where: { id } });
    if (!existing) return notFound("Address not found");
    if (existing.userId !== user.userId) return forbidden();

    const body = await req.json();
    const parsed = updateAddressSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    if (parsed.data.isDefault) {
      await db.address.updateMany({
        where: { userId: user.userId },
        data: { isDefault: false },
      });
    }

    const address = await db.address.update({ where: { id }, data: parsed.data });
    return ok(address);
  } catch (err) {
    console.error("[PATCH /api/addresses/[id]]", err);
    return serverError(err);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { id } = await params;
    const existing = await db.address.findUnique({ where: { id } });
    if (!existing) return notFound("Address not found");
    if (existing.userId !== user.userId) return forbidden();

    await db.address.delete({ where: { id } });
    return ok({ message: "Address deleted" });
  } catch (err) {
    console.error("[DELETE /api/addresses/[id]]", err);
    return serverError(err);
  }
}
