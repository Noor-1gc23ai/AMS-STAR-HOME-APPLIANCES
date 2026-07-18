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

    console.log("USER:", user.userId);
    console.log("PRODUCT:", productId);

    const body = await req.json();
    console.log("BODY:", body);

    const { quantity } = body;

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

    console.log("UPDATED:", updated);

    return ok(updated);
  } catch (err) {
    console.error("PATCH ERROR:", err);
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
