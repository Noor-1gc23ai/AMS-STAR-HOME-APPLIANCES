import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, badRequest } from "@/lib/api-auth";

export async function GET(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const items = await db.wishlistItem.findMany({
      where: { userId: user.userId },
      include: {
        product: {
          include: { images: { where: { isPrimary: true }, take: 1 }, category: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return ok(items);
  } catch (err) {
    console.error("[GET /api/wishlist]", err);
    return serverError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const body = await req.json();
    const { productId } = body;
    if (!productId) return badRequest("productId is required");

    const product = await db.product.findUnique({ where: { id: productId, isActive: true } });
    if (!product) return badRequest("Product not found");

    const item = await db.wishlistItem.upsert({
      where: { userId_productId: { userId: user.userId, productId } },
      update: {},
      create: { userId: user.userId, productId },
    });

    return ok(item, 201);
  } catch (err) {
    console.error("[POST /api/wishlist]", err);
    return serverError(err);
  }
}
