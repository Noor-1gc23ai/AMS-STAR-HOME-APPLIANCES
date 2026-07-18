"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { Search, IndianRupee } from "lucide-react";
import { toast } from "sonner";

const ORDER_STATUSES = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED"] as const;

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    apiFetch("/api/orders")
      .then((res: any) => setOrders(res.orders || res.data || []))
      .catch((err: any) => toast.error(err.message || "Failed to load orders"))
      .finally(() => setIsLoading(false));
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const previous = orders;
    setUpdatingId(id);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    try {
      await apiFetch(`/api/orders/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast.success("Order status updated");
    } catch (err: any) {
      setOrders(previous);
      toast.error(err.message || "Failed to update order status");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders = orders.filter((o) =>
    o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
    (o.user?.name || "").toLowerCase().includes(search.toLowerCase())
  );

  const StatusSelect = ({ o, className }: { o: any; className?: string }) => (
    <Select
      value={o.status}
      disabled={updatingId === o.id}
      onChange={(e) => updateStatus(o.id, e.target.value)}
      className={className}
    >
      {ORDER_STATUSES.map((s) => (
        <option key={s} value={s}>{s}</option>
      ))}
    </Select>
  );

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Manage Orders</h1>
        <p className="text-muted-foreground text-sm">View and fulfill shop orders.</p>
      </div>

      <Card>
        <CardHeader className="border-b p-4">
          <div className="relative sm:max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search order ID or customer..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>

        {/* Desktop / tablet table */}
        <div className="overflow-x-auto hidden lg:block">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
              <tr>
                <th className="px-6 py-3 font-medium">Order ID</th>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Amount</th>
                <th className="px-6 py-3 font-medium">Payment</th>
                <th className="px-6 py-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center">Loading...</td></tr>
              ) : filteredOrders.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">No orders found</td></tr>
              ) : (
                filteredOrders.map((o) => (
                  <tr key={o.id} className="bg-background border-b hover:bg-muted/20">
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground">{o.orderNumber}</div>
                      <div className="text-xs text-muted-foreground">{new Date(o.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">{o.user?.name || "Customer"}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium flex items-center"><IndianRupee className="w-3 h-3 mr-0.5" />{o.total}</div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={o.paymentStatus === "PAID" ? "default" : "secondary"}>{o.paymentStatus}</Badge>
                      <div className="text-xs text-muted-foreground mt-1">{o.paymentMethod}</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <StatusSelect o={o} className="h-9 w-[150px] ml-auto text-xs" />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile card list */}
        <div className="lg:hidden divide-y">
          {isLoading ? (
            <div className="p-8 text-center text-sm text-muted-foreground">Loading...</div>
          ) : filteredOrders.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">No orders found</div>
          ) : (
            filteredOrders.map((o) => (
              <div key={o.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">{o.orderNumber}</p>
                    <p className="text-xs text-muted-foreground">{o.user?.name || "Customer"} · {new Date(o.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-medium flex items-center justify-end"><IndianRupee className="w-3 h-3 mr-0.5" />{o.total}</div>
                    <Badge variant={o.paymentStatus === "PAID" ? "default" : "secondary"} className="text-[11px] mt-1">{o.paymentStatus}</Badge>
                  </div>
                </div>
                <StatusSelect o={o} className="h-10 w-full" />
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
