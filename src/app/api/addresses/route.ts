import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, badRequest } from "@/lib/api-auth";
import { z } from "zod";

const addressSchema = z.object({
  label: z.string().max(50).default("Home"),
  street: z.string().min(5, "Please enter full street address"),
  area: z.string().min(2),
  city: z.string().default("Bengaluru"),
  state: z.string().default("Karnataka"),
  pincode: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
  landmark: z.string().max(200).optional(),
  isDefault: z.boolean().default(false),
});

export async function GET(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const addresses = await db.address.findMany({
      where: { userId: user.userId },
      orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
    });
    return ok(addresses);
  } catch (err) {
    console.error("[GET /api/addresses]", err);
    return serverError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const body = await req.json();
    const parsed = addressSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    // If this is the default address, unset all others
    if (parsed.data.isDefault) {
      await db.address.updateMany({
        where: { userId: user.userId },
        data: { isDefault: false },
      });
    }

    const address = await db.address.create({
      data: { ...parsed.data, userId: user.userId },
    });

    return ok(address, 201);
  } catch (err) {
    console.error("[POST /api/addresses]", err);
    return serverError(err);
  }
}
