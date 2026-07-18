import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, badRequest } from "@/lib/api-auth";
import { z } from "zod";

const reviewSchema = z.object({
  productId: z.string(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const body = await req.json();
    const parsed = reviewSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const { productId, rating, comment } = parsed.data;

    const review = await db.review.upsert({
      where: { userId_productId: { userId: user.userId, productId } },
      update: { rating, comment },
      create: { userId: user.userId, productId, rating, comment },
    });

    // Update product rating
    const stats = await db.review.aggregate({
      where: { productId },
      _avg: { rating: true },
      _count: true,
    });

    await db.product.update({
      where: { id: productId },
      data: {
        rating: stats._avg.rating ?? 0,
        reviewCount: stats._count,
      },
    });

    return ok(review, 201);
  } catch (err) {
    console.error("[POST /api/reviews]", err);
    return serverError(err);
  }
}
