import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, ok, serverError, badRequest } from "@/lib/api-auth";
import { createProductSchema } from "@/lib/validations/product";
import { slugify } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const condition = searchParams.get("condition");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const featured = searchParams.get("featured");
   const sort = searchParams.get("sort") ?? "createdAt_desc";

const rawPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
const page = Number.isNaN(rawPage) ? 1 : Math.max(rawPage, 1);

const rawLimit = Number.parseInt(searchParams.get("limit") ?? "12", 10);
const limit = Number.isNaN(rawLimit)
  ? 12
  : Math.min(Math.max(rawLimit, 1), 50);
    const skip = (page - 1) * limit;
    const adminView = searchParams.get("admin") === "true";

    const where: Record<string, unknown> = {};
    if (!adminView) where.isActive = true;
    if (category) where.category = { slug: category };
    if (condition) where.condition = condition;
    if (featured === "true") where.isFeatured = true;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { brand: { contains: search, mode: "insensitive" } },
      ];
    }
    if (minPrice || maxPrice) {
      where.price = {
        ...(minPrice ? { gte: parseFloat(minPrice) } : {}),
        ...(maxPrice ? { lte: parseFloat(maxPrice) } : {}),
      };
    }

    const [sortField, sortOrder] = sort.split("_");
    const orderBy: Record<string, string> = { [sortField ?? "createdAt"]: sortOrder ?? "desc" };

    const [products, total] = await Promise.all([
      db.product.findMany({
        where,
        include: {
          category: { select: { id: true, name: true, slug: true } },
          images: { orderBy: { sortOrder: "asc" } },
        },
        orderBy,
        skip,
        take: limit,
      }),
      db.product.count({ where }),
    ]);

    return ok({ products, total, page, totalPages: Math.ceil(total / limit) }, 200, {
      // Public catalog data doesn't need to be re-fetched from the DB on
      // every request — 30s fresh + 60s stale-while-revalidate lets the
      // CDN/browser serve instantly while quietly refreshing in the background.
      "Cache-Control": adminView ? "no-store" : "public, s-maxage=30, stale-while-revalidate=60",
    });
  } catch (err) {
    console.error("[GET /api/products]", err);
    return serverError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const { images, ...productData } = parsed.data;
    const slug = productData.slug ?? slugify(productData.name);

    const product = await db.product.create({
      data: {
        ...productData,
        slug,
        images: images
          ? {
              create: images.map((img, i) => ({
                url: img.url,
                alt: img.alt ?? productData.name,
                isPrimary: img.isPrimary ?? i === 0,
                sortOrder: i,
              })),
            }
          : undefined,
      },
      include: {
        category: true,
        images: true,
      },
    });

    return ok(product, 201);
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2002") {
      return badRequest("A product with this slug or SKU already exists");
    }
    console.error("[POST /api/products]", err);
    return serverError(err);
  }
}
