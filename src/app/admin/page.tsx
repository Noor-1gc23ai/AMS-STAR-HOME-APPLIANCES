"use client";

import { useApiQuery } from "@/hooks/use-api-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IndianRupee, Package, Users, CalendarCheck, ArrowUpRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface DashboardResponse {
  stats: {
    todayBookings: number;
    totalBookings: number;
    pendingBookings: number;
    completedBookings: number;
    activeMechanics: number;
    totalMechanics: number;
    revenueThisMonth: number;
    totalRevenue: number;
    pendingOrders: number;
    totalOrders: number;
    lowStockProducts: number;
    bookingsLast7Days: number;
  };
  recentBookings: any[];
  recentOrders: any[];
}

export default function AdminDashboardPage() {
  const { data, isLoading, error } = useApiQuery<DashboardResponse>("/api/admin/dashboard");
  const stats = data?.stats;
  const recentBookings = data?.recentBookings ?? [];
  const recentOrders = data?.recentOrders ?? [];

  const statCards = [
    {
      title: "Today's Bookings",
      value: stats?.todayBookings ?? 0,
      icon: CalendarCheck,
      trend: `${stats?.bookingsLast7Days ?? 0} in last 7 days`,
      href: "/admin/bookings",
    },
    {
      title: "Pending Actions",
      value: stats?.pendingBookings ?? 0,
      icon: Package,
      trend: `${stats?.pendingOrders ?? 0} pending orders`,
      urgent: true,
      href: "/admin/bookings",
    },
    {
      title: "Active Mechanics",
      value: stats?.activeMechanics ?? 0,
      icon: Users,
      trend: `Out of ${stats?.totalMechanics ?? 0} total`,
      href: "/admin/mechanics",
    },
    {
      title: "Revenue (30d)",
      value: `₹${(stats?.revenueThisMonth ?? 0).toLocaleString("en-IN")}`,
      icon: IndianRupee,
      trend: `₹${(stats?.totalRevenue ?? 0).toLocaleString("en-IN")} all-time`,
      href: "/admin/orders",
    },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight font-heading">Admin Dashboard</h1>
          <p className="text-muted-foreground text-sm sm:text-base">Overview of your business operations.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/products/new">
            <Button size="sm" variant="outline">Add Product</Button>
          </Link>
          <Link href="/admin/bookings">
            <Button size="sm">View Bookings</Button>
          </Link>
        </div>
      </div>

      {error && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="p-4 text-sm text-destructive">
            {error.message || "Failed to load dashboard stats."}
          </CardContent>
        </Card>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-muted animate-pulse rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {statCards.map((stat) => (
            <Link key={stat.title} href={stat.href} className="block group">
              <Card
                className={`h-full transition-all hover:border-primary/40 hover:shadow-md ${
                  stat.urgent && Number(stat.value) > 0
                    ? "border-destructive/50 bg-destructive/5"
                    : ""
                }`}
              >
                <CardContent className="p-5 sm:p-6">
                  <div className="flex justify-between items-start gap-3">
                    <div className="space-y-1.5 min-w-0">
                      <p className="text-sm font-medium text-muted-foreground truncate">
                        {stat.title}
                      </p>
                      <p className="text-2xl sm:text-3xl font-bold truncate">
                        {stat.value}
                      </p>
                    </div>
                    <div
                      className={`p-3 rounded-full shrink-0 ${
                        stat.urgent && Number(stat.value) > 0
                          ? "bg-destructive/20 text-destructive"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      <stat.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-muted-foreground">
                    {stat.trend}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between p-4 sm:p-6 pb-3 border-b space-y-0">
            <CardTitle className="text-base sm:text-lg font-semibold flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-primary" />
              Recent Bookings
            </CardTitle>
            <Link href="/admin/bookings">
              <Button variant="ghost" size="sm" className="text-xs">
                View All <ArrowUpRight className="w-3 h-3 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-4 space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 bg-muted animate-pulse rounded-lg" />
                ))}
              </div>
            ) : recentBookings.length > 0 ? (
              <div className="divide-y">
                {recentBookings.map((booking: any) => (
                  <Link
                    key={booking.id}
                    href={`/admin/bookings/${booking.id}`}
                    className="p-4 flex items-center justify-between gap-3 hover:bg-muted/50 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-medium truncate">{booking.bookingNumber}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground truncate">
                        {booking.applianceType.replace("_", " ")}
                        {booking.customer?.name ? ` · ${booking.customer.name}` : ""}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <Badge
                        variant={
                          booking.status === "PENDING"
                            ? "destructive"
                            : booking.status === "COMPLETED"
                              ? "default"
                              : "secondary"
                        }
                        className="text-[11px]"
                      >
                        {booking.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(booking.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground text-sm">
                No recent bookings
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between p-4 sm:p-6 pb-3 border-b space-y-0">
            <CardTitle className="text-base sm:text-lg font-semibold flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-primary" />
              Recent Orders
            </CardTitle>
            <Link href="/admin/orders">
              <Button variant="ghost" size="sm" className="text-xs">
                View All <ArrowUpRight className="w-3 h-3 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-4 space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 bg-muted animate-pulse rounded-lg" />
                ))}
              </div>
            ) : recentOrders.length > 0 ? (
              <div className="divide-y">
                {recentOrders.map((order: any) => (
                  <Link
                    key={order.id}
                    href="/admin/orders"
                    className="p-4 flex items-center justify-between gap-3 hover:bg-muted/50 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-medium truncate">{order.orderNumber}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground truncate">
                        {order.user?.name || "Customer"}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-semibold">₹{Number(order.total).toLocaleString("en-IN")}</p>
                      <p className="text-xs text-muted-foreground">{order.status}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground text-sm">
                No recent orders
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
