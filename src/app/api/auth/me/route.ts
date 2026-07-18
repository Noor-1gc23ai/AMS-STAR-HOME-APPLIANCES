import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, unauthorized, serverError } from "@/lib/api-auth";

export async function GET(req: NextRequest) {
  try {
    const { user: authUser, error } = requireAuth(req);
    if (error) return error;

    const user = await db.user.findUnique({
      where: { id: authUser.userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        avatar: true,
        language: true,
        isActive: true,
        createdAt: true,
      },
    });

    if (!user || !user.isActive) return unauthorized("Account not found or inactive");
    return ok(user);
  } catch (err) {
    console.error("[GET /api/auth/me]", err);
    return serverError(err);
  }
}
