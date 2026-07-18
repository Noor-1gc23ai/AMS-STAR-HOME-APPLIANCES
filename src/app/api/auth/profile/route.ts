import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, badRequest } from "@/lib/api-auth";
import { z } from "zod";

const updateProfileSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  phone: z.string().regex(/^[6-9]\d{9}$/).optional().or(z.literal("")),
  avatar: z.string().url().optional(),
  language: z.enum(["ENGLISH", "URDU", "KANNADA"]).optional(),
});

export async function PATCH(req: NextRequest) {
  try {
    const { user: authUser, error } = requireAuth(req);
    if (error) return error;

    const body = await req.json();
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const user = await db.user.update({
      where: { id: authUser.userId },
      data: parsed.data,
      select: { id: true, name: true, email: true, phone: true, role: true, avatar: true, language: true },
    });

    return ok(user);
  } catch (err) {
    console.error("[PATCH /api/auth/profile]", err);
    return serverError(err);
  }
}
