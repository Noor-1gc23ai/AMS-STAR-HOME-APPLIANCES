import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, forbidden, notFound, badRequest } from "@/lib/api-auth";
import { z } from "zod";

const updateOrderSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED"]).optional(),
  paymentStatus: z.enum(["PENDING", "PAID", "REFUNDED", "FAILED"]).optional(),
});

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { id } = await params;
    const order = await db.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: { include: { images: { where: { isPrimary: true }, take: 1 } } },
          },
        },
        address: true,
        user: { select: { id: true, name: true, email: true, phone: true } },
      },
    });

    if (!order) return notFound("Order not found");
    if (user.role === "CUSTOMER" && order.userId !== user.userId) return forbidden();
    return ok(order);
  } catch (err) {
    console.error("[GET /api/orders/[id]]", err);
    return serverError(err);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;
    if (user.role !== "ADMIN") return forbidden();

    const { id } = await params;
    const body = await req.json();
    const parsed = updateOrderSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const order = await db.order.update({
      where: { id },
      data: parsed.data,
    });

    // Notify customer
    if (parsed.data?.status) {
      await db.notification.create({
        data: {
          userId: order.userId,
          title: "Order Update",
          message: `Your order #${order.orderNumber} is now: ${parsed.data.status}`,
          type: "ORDER",
          link: `/dashboard/orders`,
        },
      });
    }

    return ok(order);
  } catch (err: unknown) {
    if ((err as { code?: string }).code === "P2025") return notFound("Order not found");
    console.error("[PATCH /api/orders/[id]]", err);
    return serverError(err);
  }
}
