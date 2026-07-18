import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, ok, serverError, badRequest, notFound } from "@/lib/api-auth";
import { updateProductSchema } from "@/lib/validations/product";
import { slugify } from "@/lib/utils";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const product = await db.product.findUnique({
      where: { slug },
      include: {
        category: true,
        images: { orderBy: { sortOrder: "asc" } },
        reviews: {
          include: { user: { select: { id: true, name: true, avatar: true } } },
          orderBy: { createdAt: "desc" },
          take: 20,
        },
      },
    });

    if (!product || (!product.isActive)) return notFound("Product not found");
    return ok(product);
  } catch (err) {
    console.error("[GET /api/products/[slug]]", err);
    return serverError(err);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const { slug } = await params;
    const body = await req.json();
    const parsed = updateProductSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const { images, name, ...rest } = parsed.data;
    const newSlug = name ? (rest.slug ?? slugify(name)) : undefined;

    const product = await db.product.update({
      where: { slug },
      data: {
        ...rest,
        ...(name ? { name } : {}),
        ...(newSlug ? { slug: newSlug } : {}),
      },
      include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
    });

    // If new images provided, replace all
    if (images) {
      await db.productImage.deleteMany({ where: { productId: product.id } });
      await db.productImage.createMany({
        data: images.map((img, i) => ({
          productId: product.id,
          url: img.url,
          alt: img.alt ?? product.name,
          isPrimary: img.isPrimary ?? i === 0,
          sortOrder: i,
        })),
      });
    }

    return ok(product);
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2025") return notFound("Product not found");
    console.error("[PATCH /api/products/[slug]]", err);
    return serverError(err);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const { slug } = await params;
    // Soft delete
    await db.product.update({ where: { slug }, data: { isActive: false } });
    return ok({ message: "Product removed" });
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2025") return notFound("Product not found");
    console.error("[DELETE /api/products/[slug]]", err);
    return serverError(err);
  }
}
