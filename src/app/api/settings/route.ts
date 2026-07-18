import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, ok, serverError } from "@/lib/api-auth";

// Default settings keys
const DEFAULT_SETTINGS: Record<string, string> = {
  businessName: "AMS Star Home Appliances",
  businessPhone: "8050195311",
  businessWhatsApp: "+918050195311",
  businessEmail: "amsstarhomeappliances@gmail.com",
  businessAddress: "Bengaluru, Karnataka",
  businessHours: JSON.stringify({ weekdays: "9 AM – 7 PM", saturday: "9 AM – 2 PM", sunday: "Closed" }),
  upiQrImage: "",
  logoUrl: "",
  tagline: "Bengaluru's Trusted Appliance Repair Specialists",
  serviceChargeRefrigerator: "300",
  serviceChargeWashingMachine: "350",
  serviceChargeMicrowaveOven: "250",
};

export async function GET(req: NextRequest) {
  try {
    const settings = await db.setting.findMany();
    const map: Record<string, string> = { ...DEFAULT_SETTINGS };
    for (const s of settings) {
      map[s.key] = s.value;
    }
    return ok(map);
  } catch (err) {
    console.error("[GET /api/settings]", err);
    return serverError(err);
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const body = await req.json() as Record<string, string>;

    await Promise.all(
      Object.entries(body).map(([key, value]) =>
        db.setting.upsert({
          where: { key },
          update: { value: String(value) },
          create: { key, value: String(value) },
        })
      )
    );

    return ok({ message: "Settings updated" });
  } catch (err) {
    console.error("[PATCH /api/settings]", err);
    return serverError(err);
  }
}
