import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, ok, serverError, badRequest, notFound } from "@/lib/api-auth";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const { id } = await params;
    const body = await req.json();

    const offer = await db.offer.update({
      where: { id },
      data: {
        ...body,
        startDate: body.startDate ? new Date(body.startDate) : undefined,
        endDate: body.endDate ? new Date(body.endDate) : undefined,
      },
    });

    return ok(offer);
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2025") return notFound("Offer not found");
    console.error("[PATCH /api/offers/[id]]", err);
    return serverError(err);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const { id } = await params;
    await db.offer.delete({ where: { id } });
    return ok({ message: "Offer deleted" });
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2025") return notFound("Offer not found");
    console.error("[DELETE /api/offers/[id]]", err);
    return serverError(err);
  }
}
