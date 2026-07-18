import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, ok, serverError, badRequest } from "@/lib/api-auth";
import { createCategorySchema } from "@/lib/validations/product";
import { slugify } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try {
    const { error } = requireAdmin(req);
    const isAdmin = !error;

    const categories = await db.category.findMany({
      where: isAdmin ? undefined : { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      include: { _count: { select: { products: true } } },
    });

    if (isAdmin) return ok(categories);

    return ok(categories, 200, {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    });
  } catch (err) {
    console.error("[GET /api/categories]", err);
    return serverError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const body = await req.json();
    const parsed = createCategorySchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const { name, ...rest } = parsed.data;
    const slug = rest.slug ?? slugify(name);

    const category = await db.category.create({ data: { name, ...rest, slug } });
    return ok(category, 201);
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2002") return badRequest("Category already exists");
    console.error("[POST /api/categories]", err);
    return serverError(err);
  }
}
