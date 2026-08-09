import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, badRequest } from "@/lib/api-auth";
import { addToCartSchema } from "@/lib/validations/order";

export async function GET(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const items = await db.cartItem.findMany({
      where: { userId: user.userId },
      include: {
        product: {
          include: { images: { where: { isPrimary: true }, take: 1 } },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const subtotal = items.reduce(
      (sum: number, item: any) => sum + Number(item.product.price) * item.quantity,
      0
    );

    return ok({ items, subtotal, count: items.length });
  } catch (err) {
    console.error("[GET /api/cart]", err);
    return serverError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const body = await req.json();
    const parsed = addToCartSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const { productId, quantity } = parsed.data;

    // Check product exists and has stock
    const product = await db.product.findUnique({
      where: { id: productId, isActive: true },
    });
    if (!product) return badRequest("Product not found");
    if (product.stock < quantity) return badRequest(`Only ${product.stock} units available`);

    const item = await db.cartItem.upsert({
      where: { userId_productId: { userId: user.userId, productId } },
      update: { quantity: { increment: quantity } },
      create: { userId: user.userId, productId, quantity },
      include: {
        product: { include: { images: { where: { isPrimary: true }, take: 1 } } },
      },
    });

    return ok(item, 201);
  } catch (err) {
    console.error("[POST /api/cart]", err);
    return serverError(err);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { searchParams } = new URL(req.url);
    if (searchParams.get("clear") === "true") {
      await db.cartItem.deleteMany({ where: { userId: user.userId } });
      return ok({ message: "Cart cleared" });
    }

    return badRequest("Specify ?clear=true to clear the cart");
  } catch (err) {
    console.error("[DELETE /api/cart]", err);
    return serverError(err);
  }
}
