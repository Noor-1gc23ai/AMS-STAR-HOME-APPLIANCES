"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IndianRupee, Package, Users, CalendarCheck, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiFetch("/api/admin/dashboard")
      .then((res: any) => {
        setStats(res.stats);
        setRecentBookings(res.recentBookings || []);
        setRecentOrders(res.recentOrders || []);
      })
      .catch((err: any) => toast.error(err.message || "Failed to load dashboard stats"))
      .finally(() => setIsLoading(false));
  }, []);
  const statCards = [
    { title: "Today's Bookings", value: stats?.todayBookings || 0, icon: CalendarCheck, trend: "+2 from yesterday" },
    { title: "Pending Actions", value: stats?.pendingBookings || 0, icon: Package, trend: "Requires attention", urgent: true },
    { title: "Active Mechanics", value: stats?.activeMechanics || 0, icon: Users, trend: `Out of total ${stats?.totalMechanics || 0}` },
    { title: "Revenue (Month)", value: `₹${stats?.revenueThisMonth || 0}`, icon: IndianRupee, trend: "+15% vs last month" },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Overview of your business operations.</p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1,2,3,4].map(i => <div key={i} className="h-32 bg-muted animate-pulse rounded-xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, i) => (
            <Card key={i} className={stat.urgent && stat.value > 0 ? "border-destructive/50 bg-destructive/5" : ""}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.urgent && stat.value > 0 ? "bg-destructive/20 text-destructive" : "bg-primary/10 text-primary"}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="mt-4 text-xs text-muted-foreground">
                  {stat.trend}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 border-b">
            <CardTitle className="text-lg font-medium">Recent Bookings</CardTitle>
            <Link href="/admin/bookings">
              <Button variant="ghost" size="sm" className="text-xs">View All <ArrowUpRight className="w-3 h-3 ml-1" /></Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {recentBookings.length > 0 ? (
              <div className="divide-y">
                {recentBookings.map((booking: any) => (
                  <div key={booking.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                    <div>
                      <p className="font-medium">{booking.bookingNumber}</p>
                      <p className="text-sm text-muted-foreground">{booking.applianceType.replace("_", " ")}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{booking.status}</p>
                      <p className="text-xs text-muted-foreground">{new Date(booking.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground text-sm">No recent bookings</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 border-b">
            <CardTitle className="text-lg font-medium">Recent Orders</CardTitle>
            <Link href="/admin/orders">
              <Button variant="ghost" size="sm" className="text-xs">View All <ArrowUpRight className="w-3 h-3 ml-1" /></Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {recentOrders.length > 0 ? (
              <div className="divide-y">
                {recentOrders.map((order: any) => (
                  <div key={order.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                    <div>
                      <p className="font-medium">{order.orderNumber}</p>
                      <p className="text-sm text-muted-foreground">{order.user?.name || "Customer"}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">₹{Number(order.total)}</p>
                      <p className="text-xs text-muted-foreground">{order.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground text-sm">No recent orders</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}