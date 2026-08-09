import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAuth, ok, serverError, badRequest, generateOrderNumber } from "@/lib/api-auth";
import { createOrderSchema } from "@/lib/validations/order";
import { notifyNewOrder } from "@/lib/whatsapp";

export async function GET(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = parseInt(searchParams.get("limit") ?? "20");
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};
    if (user.role === "CUSTOMER") where.userId = user.userId;
    if (status) where.status = status;

    const [orders, total] = await Promise.all([
      db.order.findMany({
        where,
        include: {
          items: { include: { product: { include: { images: { where: { isPrimary: true }, take: 1 } } } } },
          address: true,
          ...(user.role === "ADMIN"
            ? { user: { select: { id: true, name: true, email: true, phone: true } } }
            : {}),
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      db.order.count({ where }),
    ]);

    return ok({ orders, total, page, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    console.error("[GET /api/orders]", err);
    return serverError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const { user, error } = requireAuth(req);
    if (error) return error;

    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.errors[0]?.message ?? "Invalid input");

    const data = parsed.data;

    // Resolve or create address (and verify ownership)
    let addressId: string | undefined = data.addressId;
    if (addressId) {
      const addr = await db.address.findUnique({ where: { id: addressId } });
      if (!addr || addr.userId !== user.userId) {
        return badRequest("Invalid delivery address");
      }
    } else if (data.street) {
      const addr = await db.address.create({
        data: {
          userId: user.userId,
          street: data.street,
          area: data.area ?? "",
          city: data.city ?? "Bengaluru",
          pincode: data.pincode ?? "",
          landmark: data.landmark,
          label: "Delivery Address",
        },
      });
      addressId = addr.id;
    }

    // Run stock validation + order creation + stock decrement in a single transaction
    const order = await db.$transaction(async (tx: any) => {
      // Re-read products inside transaction for consistent stock levels
      const productIds = data.items.map((i) => i.productId);
      const products = await tx.product.findMany({
        where: { id: { in: productIds }, isActive: true },
      });

      if (products.length !== productIds.length) {
        throw new Error("One or more products are unavailable");
      }

      for (const item of data.items) {
        const product = products.find((p: any) => p.id === item.productId)!;
        if (product.stock < item.quantity) {
          throw new Error(`Insufficient stock for ${product.name}`);
        }
      }

      const subtotal = data.items.reduce((sum: number, item: any) => {
        const product = products.find((p: any) => p.id === item.productId)!;
        return sum + Number(product.price) * item.quantity;
      }, 0);

      const created = await tx.order.create({
        data: {
          orderNumber: generateOrderNumber(),
          userId: user.userId,
          addressId,
          paymentMethod: data.paymentMethod,
          subtotal,
          total: subtotal,
          notes: data.notes,
          status: "PENDING",
          items: {
            create: data.items.map((item) => {
              const product = products.find((p: any) => p.id === item.productId)!;
              return {
                productId: item.productId,
                productName: product.name,
                price: product.price,
                quantity: item.quantity,
              };
            }),
          },
        },
        include: {
          items: true,
          address: true,
          user: { select: { name: true, phone: true } },
        },
      });

      // Decrement stock atomically
      await Promise.all(
        data.items.map((item) =>
          tx.product.update({
            where: { id: item.productId },
            data: { stock: { decrement: item.quantity } },
          })
        )
      );

      return created;
    });

    // Clear cart after successful transaction
    await db.cartItem.deleteMany({ where: { userId: user.userId } });

    // WhatsApp notification (non-blocking)
    if (order.user.phone) {
      notifyNewOrder({
        customerPhone: order.user.phone,
        customerName: order.user.name,
        orderNumber: order.orderNumber,
        total: Number(order.subtotal).toFixed(2),
      }).catch(console.error);
    }

    // In-app notification
    await db.notification.create({
      data: {
        userId: user.userId,
        title: "Order Confirmed",
        message: `Your order #${order.orderNumber} has been placed. Total: ₹${Number(order.subtotal).toFixed(2)}`,
        type: "ORDER",
        link: `/dashboard/orders`,
      },
    });

    return ok(order, 201);
  } catch (err) {
    console.error("[POST /api/orders]", err);
    return serverError(err);
  }
}
