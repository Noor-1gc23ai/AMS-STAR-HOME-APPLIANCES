import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, badRequest, notFound } from "@/lib/api-auth";
import { updateCartSchema } from "@/lib/validations/order";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { productId } = await params;

    const body = await req.json();
    const parsed = updateCartSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(parsed.error.errors[0]?.message ?? "Invalid quantity");
    }
    const { quantity } = parsed.data;

    const product = await db.product.findUnique({ where: { id: productId } });
    if (!product) return notFound("Product not found");
    if (product.stock < quantity) {
      return badRequest(`Only ${product.stock} units available`);
    }

    const updated = await db.cartItem.update({
      where: {
        userId_productId: {
          userId: user.userId,
          productId,
        },
      },
      data: {
        quantity,
      },
    });

    return ok(updated);
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2025") return notFound("Cart item not found");
    console.error("[PATCH /api/cart/[productId]]", err);
    return serverError(err);
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { productId } = await params;
    await db.cartItem.delete({
      where: { userId_productId: { userId: user.userId, productId } },
    });

    return ok({ message: "Item removed from cart" });
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2025") return notFound("Cart item not found");
    console.error("[DELETE /api/cart/[productId]]", err);
    return serverError(err);
  }
}
