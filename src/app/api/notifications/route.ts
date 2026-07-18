import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError } from "@/lib/api-auth";

export async function GET(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { searchParams } = new URL(req.url);
    const unreadOnly = searchParams.get("unread") === "true";

    const where: Record<string, unknown> = { userId: user.userId };
    if (unreadOnly) where.isRead = false;

    const [notifications, unreadCount] = await Promise.all([
      db.notification.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
      db.notification.count({ where: { userId: user.userId, isRead: false } }),
    ]);

    return ok({ notifications, unreadCount });
  } catch (err) {
    console.error("[GET /api/notifications]", err);
    return serverError(err);
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    // Mark all as read
    await db.notification.updateMany({
      where: { userId: user.userId, isRead: false },
      data: { isRead: true },
    });

    return ok({ message: "All notifications marked as read" });
  } catch (err) {
    console.error("[PATCH /api/notifications]", err);
    return serverError(err);
  }
}
