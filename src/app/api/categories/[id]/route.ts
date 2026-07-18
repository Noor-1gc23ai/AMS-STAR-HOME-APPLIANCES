import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, ok, serverError, badRequest, notFound } from "@/lib/api-auth";
import { z } from "zod";

const updateCategorySchema = z.object({
  name: z.string().min(2).max(100).optional(),
  slug: z
    .string()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase with hyphens only")
    .optional(),
  description: z.string().optional(),
  image: z.string().url().optional(),
  isActive: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const { id } = await params;
    const body = await req.json();
    const parsed = updateCategorySchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const category = await db.category.update({ where: { id }, data: parsed.data });
    return ok(category);
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2025") return notFound("Category not found");
    if ((err as { code?: string }).code === "P2002") return badRequest("A category with this name or slug already exists");
    console.error("[PATCH /api/categories/[id]]", err);
    return serverError(err);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const { id } = await params;
    // Soft delete — deactivate instead of removing, so existing products
    // that reference this category don't end up orphaned.
    await db.category.update({ where: { id }, data: { isActive: false } });
    return ok({ message: "Category deactivated" });
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2025") return notFound("Category not found");
    console.error("[DELETE /api/categories/[id]]", err);
    return serverError(err);
  }
}
