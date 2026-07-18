import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, ok, serverError, badRequest } from "@/lib/api-auth";
import { createOfferSchema } from "@/lib/validations/order";

export async function GET() {
  try {
    const now = new Date();
    const offers = await db.offer.findMany({
      where: { isActive: true, startDate: { lte: now }, endDate: { gte: now } },
      include: {
        products: {
          include: {
            product: { include: { images: { where: { isPrimary: true }, take: 1 } } },
          },
        },
      },
      orderBy: { startDate: "desc" },
    });
    return ok(offers, 200, {
      "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
    });
  } catch (err) {
    console.error("[GET /api/offers]", err);
    return serverError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const body = await req.json();
    const parsed = createOfferSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const { productIds, ...offerData } = parsed.data;

    const offer = await db.offer.create({
      data: {
        ...offerData,
        startDate: new Date(offerData.startDate),
        endDate: new Date(offerData.endDate),
        products: productIds
          ? { create: productIds.map((productId) => ({ productId })) }
          : undefined,
      },
      include: { products: true },
    });

    return ok(offer, 201);
  } catch (err) {
    console.error("[POST /api/offers]", err);
    return serverError(err);
  }
}
