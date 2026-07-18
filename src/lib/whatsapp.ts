/**
 * WhatsApp notification service.
 * Uses Twilio WhatsApp API when credentials are configured.
 * Falls back to logging in development.
 */

const ADMIN_WHATSAPP = "+918050195311";

interface WhatsAppMessage {
  to: string;
  body: string;
}

async function sendMessage(msg: WhatsAppMessage): Promise<void> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_WHATSAPP_FROM; // e.g. whatsapp:+14155238886

  if (!accountSid || !authToken || !fromNumber) {
    // Development fallback — log the message
    console.info("[WhatsApp]", msg.to, "→", msg.body.slice(0, 80));
    return;
  }

  const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
  const body = new URLSearchParams({
    From: fromNumber,
    To: `whatsapp:${msg.to}`,
    Body: msg.body,
  });

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  if (!response.ok) {
    const err = await response.text();
    console.error("[WhatsApp] Failed to send:", err);
  }
}

// ─── Notification templates ───────────────────────────────────────────────────

export async function notifyBookingConfirmed(opts: {
  customerPhone: string;
  customerName: string;
  bookingNumber: string;
  applianceType: string;
  date: string;
  slot: string;
}): Promise<void> {
  const { customerPhone, customerName, bookingNumber, applianceType, date, slot } = opts;
  await Promise.all([
    sendMessage({
      to: customerPhone,
      body: `Hi ${customerName}! Your booking *${bookingNumber}* for *${applianceType}* repair is confirmed for *${date}* at *${slot}*. AMS Star Home Appliances — 8050195311`,
    }),
    sendMessage({
      to: ADMIN_WHATSAPP,
      body: `New booking *${bookingNumber}* — ${applianceType} repair by ${customerName} (${customerPhone}) on ${date} at ${slot}.`,
    }),
  ]);
}

export async function notifyMechanicAssigned(opts: {
  customerPhone: string;
  customerName: string;
  bookingNumber: string;
  mechanicName: string;
  mechanicPhone: string;
}): Promise<void> {
  const { customerPhone, customerName, bookingNumber, mechanicName, mechanicPhone } = opts;
  await sendMessage({
    to: customerPhone,
    body: `Hi ${customerName}! Your technician for booking *${bookingNumber}* is *${mechanicName}* (${mechanicPhone}). He will reach you at the scheduled time. AMS Star — 8050195311`,
  });
}

export async function notifyBookingCompleted(opts: {
  customerPhone: string;
  customerName: string;
  bookingNumber: string;
}): Promise<void> {
  const { customerPhone, customerName, bookingNumber } = opts;
  await sendMessage({
    to: customerPhone,
    body: `Hi ${customerName}! Your repair (${bookingNumber}) is complete. Thank you for choosing AMS Star Home Appliances! Rate us: amsstarhomeappliances@gmail.com`,
  });
}

export async function notifyNewOrder(opts: {
  customerPhone: string;
  customerName: string;
  orderNumber: string;
  total: string;
}): Promise<void> {
  const { customerPhone, customerName, orderNumber, total } = opts;
  await Promise.all([
    sendMessage({
      to: customerPhone,
      body: `Hi ${customerName}! Your order *${orderNumber}* (₹${total}) is confirmed. We'll update you once it's shipped. AMS Star — 8050195311`,
    }),
    sendMessage({
      to: ADMIN_WHATSAPP,
      body: `New order *${orderNumber}* — ₹${total} by ${customerName} (${customerPhone}).`,
    }),
  ]);
}

export async function notifyLowStock(opts: {
  productName: string;
  stock: number;
}): Promise<void> {
  await sendMessage({
    to: ADMIN_WHATSAPP,
    body: `Low stock alert: *${opts.productName}* has only ${opts.stock} unit(s) left.`,
  });
}
