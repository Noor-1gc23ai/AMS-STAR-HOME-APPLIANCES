import { Resend } from "resend";

// ─────────────────────────────────────────────────────────────────────────────
// Email sending (Resend)
//
// Mirrors the pattern already used for Twilio WhatsApp in `lib/whatsapp.ts`:
// if the API key isn't configured, we log to the console instead of throwing,
// so local development never breaks just because email isn't set up yet.
// ─────────────────────────────────────────────────────────────────────────────

function getResendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

function getFromAddress(): string {
  return process.env.RESEND_FROM_EMAIL || "AMS Star <onboarding@resend.dev>";
}

function getAppUrl(): string {
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}

export async function sendPasswordResetEmail(to: string, name: string, token: string): Promise<void> {
  const resend = getResendClient();
  const resetUrl = `${getAppUrl()}/reset-password?token=${encodeURIComponent(token)}`;

  if (!resend) {
    console.log(
      `[email] RESEND_API_KEY not set — logging instead of sending.\n` +
      `  To: ${to}\n  Subject: Reset your AMS Star password\n  Reset link: ${resetUrl}`
    );
    return;
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
      <h2 style="color: #111;">Reset your password</h2>
      <p>Hi ${escapeHtml(name)},</p>
      <p>We received a request to reset the password for your AMS Star account. Click the button below to choose a new one. This link expires in 1 hour.</p>
      <p style="text-align: center; margin: 32px 0;">
        <a href="${resetUrl}" style="background:#111827;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;display:inline-block;">
          Reset Password
        </a>
      </p>
      <p style="color:#666;font-size:13px;">If you didn't request this, you can safely ignore this email — your password will not change.</p>
      <p style="color:#999;font-size:12px;">If the button doesn't work, copy and paste this link into your browser:<br />${resetUrl}</p>
    </div>
  `;

  try {
    await resend.emails.send({
      from: getFromAddress(),
      to,
      subject: "Reset your AMS Star password",
      html,
    });
  } catch (err) {
    console.error("[sendPasswordResetEmail]", err);
    throw new Error("Failed to send password reset email");
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
