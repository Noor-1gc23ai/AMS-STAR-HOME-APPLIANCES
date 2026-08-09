import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, ok, serverError } from "@/lib/api-auth";
import { subDays, startOfDay } from "date-fns";

export async function GET(req: NextRequest) {
  try {
    const { error } = requireAdmin(req);
    if (error) return error;

    const now = new Date();
    const today = startOfDay(now);
    const last7Days = subDays(today, 7);
    const last30Days = subDays(today, 30);

    const [
      totalBookings,
      pendingBookings,
      todayBookings,
      completedBookings,
      cancelledBookings,
      totalOrders,
      pendingOrders,
      totalRevenue,
      totalCustomers,
      totalProducts,
      lowStockProducts,
      activeMechanics,
      totalMechanics,
      recentBookings,
      recentOrders,
      bookingsLast7Days,
      ordersLast7Days,
    ] = await Promise.all([
      db.booking.count(),
      db.booking.count({ where: { status: "PENDING" } }),
      db.booking.count({ where: { createdAt: { gte: today } } }),
      db.booking.count({ where: { status: "COMPLETED" } }),
      db.booking.count({ where: { status: "CANCELLED" } }),
      db.order.count(),
      db.order.count({ where: { status: "PENDING" } }),
      db.order.aggregate({
        _sum: { total: true },
        where: { paymentStatus: "PAID" },
      }),
      db.user.count({ where: { role: "CUSTOMER" } }),
      db.product.count({ where: { isActive: true } }),
      db.product.count({
        where: { isActive: true, stock: { lte: 5 } },
      }),
      db.mechanic.count({ where: { isActive: true } }),
      db.mechanic.count(),
      db.booking.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { customer: { select: { name: true, phone: true } } },
      }),
      db.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { name: true } },
          items: { select: { quantity: true } },
        },
      }),
      db.booking.count({ where: { createdAt: { gte: last7Days } } }),
      db.order.count({ where: { createdAt: { gte: last7Days } } }),
    ]);

    // Bookings by status
    const bookingsByStatus = await db.booking.groupBy({
      by: ["status"],
      _count: true,
    });

    // Revenue last 30 days (grouped by day is complex; return total)
    const revenueThisMonth = await db.order.aggregate({
      _sum: { total: true },
      where: { paymentStatus: "PAID", createdAt: { gte: last30Days } },
    });

    return ok({
      stats: {
        totalBookings,
        pendingBookings,
        todayBookings,
        completedBookings,
        cancelledBookings,
        totalOrders,
        pendingOrders,
        totalRevenue: Number(totalRevenue._sum.total ?? 0),
        revenueThisMonth: Number(revenueThisMonth._sum.total ?? 0),
        totalCustomers,
        totalProducts,
        lowStockProducts,
        activeMechanics,
        totalMechanics,
        bookingsLast7Days,
        ordersLast7Days,
      },
      bookingsByStatus: Object.fromEntries(bookingsByStatus.map((b: { status: string; _count: number }) => [b.status, b._count])),
      recentBookings,
      recentOrders,
    });
  } catch (err) {
    console.error("[GET /api/admin/dashboard]", err);
    return serverError(err);
  }
}
