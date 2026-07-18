import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, notFound } from "@/lib/api-auth";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { productId } = await params;
    await db.wishlistItem.delete({
      where: { userId_productId: { userId: user.userId, productId } },
    });

    return ok({ message: "Removed from wishlist" });
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2025") return notFound("Wishlist item not found");
    console.error("[DELETE /api/wishlist/[productId]]", err);
    return serverError(err);
  }
}
