import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/lib/db";
import { forgotPasswordSchema } from "@/lib/validations/auth";
import { badRequest, serverError } from "@/lib/api-auth";
import { sendPasswordResetEmail } from "@/lib/email";

const RESET_TOKEN_TTL_MS = 60 * 60 * 1000; // 1 hour

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = forgotPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");
    }

    const { email } = parsed.data;
    const genericResponse = NextResponse.json({
      message: "If an account exists for that email, a reset link has been sent.",
    });

    const user = await db.user.findUnique({ where: { email } });

    // Always return the same generic response whether or not the account
    // exists (and whether or not it's a Google-only account) — this avoids
    // leaking which emails are registered.
    if (!user || !user.isActive || !user.password) {
      return genericResponse;
    }

    // Invalidate any previous unused tokens for this user before issuing a new one.
    await db.passwordReset.updateMany({
      where: { userId: user.id, used: false },
      data: { used: true },
    });

    const token = crypto.randomBytes(32).toString("hex");
    await db.passwordReset.create({
      data: {
        userId: user.id,
        token,
        expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
      },
    });

    await sendPasswordResetEmail(user.email, user.name, token);

    return genericResponse;
  } catch (err) {
    console.error("[POST /api/auth/forgot-password]", err);
    return serverError(err);
  }
}
