import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, notFound, forbidden } from "@/lib/api-auth";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { id } = await params;
    const notification = await db.notification.findUnique({ where: { id } });
    if (!notification) return notFound("Notification not found");
    if (notification.userId !== user.userId) return forbidden();

    const updated = await db.notification.update({
      where: { id },
      data: { isRead: true },
    });

    return ok(updated);
  } catch (err) {
    console.error("[PATCH /api/notifications/[id]/read]", err);
    return serverError(err);
  }
}
