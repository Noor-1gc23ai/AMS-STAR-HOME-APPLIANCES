"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import Link from "next/link";
import { Eye, Search, ChevronRight } from "lucide-react";
import { toast } from "sonner";

const STATUS_OPTIONS = ["ALL", "PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"] as const;

function statusVariant(status: string) {
  if (status === "PENDING") return "destructive" as const;
  if (status === "COMPLETED") return "default" as const;
  return "secondary" as const;
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<string>("ALL");

  useEffect(() => {
    apiFetch("/api/bookings")
      .then((res: any) => setBookings(res.bookings || res.data || []))
      .catch((err: any) => toast.error(err.message || "Failed to load bookings"))
      .finally(() => setIsLoading(false));
  }, []);

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.bookingNumber.toLowerCase().includes(search.toLowerCase()) ||
      b.applianceType.toLowerCase().includes(search.toLowerCase()) ||
      (b.customer?.name || "").toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === "ALL" || b.status === status;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Manage Bookings</h1>
          <p className="text-muted-foreground text-sm">View and assign repair jobs.</p>
        </div>
      </div>

      <Card>
        <CardHeader className="border-b p-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search bookings..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={status} onChange={(e) => setStatus(e.target.value)} className="sm:w-[170px]">
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>{s === "ALL" ? "All statuses" : s.replace("_", " ")}</option>
              ))}
            </Select>
          </div>
        </CardHeader>

        {/* Desktop / tablet table */}
        <div className="overflow-x-auto hidden lg:block">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
              <tr>
                <th className="px-6 py-3 font-medium">ID / Date</th>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Appliance</th>
                <th className="px-6 py-3 font-medium">Schedule</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center">Loading bookings...</td></tr>
              ) : filteredBookings.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">No bookings found</td></tr>
              ) : (
                filteredBookings.map((b) => (
                  <tr key={b.id} className="bg-background border-b hover:bg-muted/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground">{b.bookingNumber}</div>
                      <div className="text-xs text-muted-foreground">{new Date(b.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">{b.customer?.name || "Customer"}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium">{b.applianceType.replace("_", " ")}</div>
                      <div className="text-xs text-muted-foreground truncate max-w-[150px]">{b.issueCategory}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">{new Date(b.preferredDate).toLocaleDateString()}</div>
                      <div className="text-xs text-muted-foreground">{b.preferredSlot}</div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={statusVariant(b.status)}>{b.status}</Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/admin/bookings/${b.id}`}>
                        <Button variant="ghost" size="sm" className="h-9">
                          <Eye className="w-4 h-4 mr-2" /> View
                        </Button>
                      </Link>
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
            <div className="p-8 text-center text-sm text-muted-foreground">Loading bookings...</div>
          ) : filteredBookings.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">No bookings found</div>
          ) : (
            filteredBookings.map((b) => (
              <Link
                key={b.id}
                href={`/admin/bookings/${b.id}`}
                className="flex items-center justify-between gap-3 p-4 active:bg-muted/50 transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{b.bookingNumber}</span>
                    <Badge variant={statusVariant(b.status)} className="text-[11px]">{b.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">
                    {b.customer?.name || "Customer"} · {b.applianceType.replace("_", " ")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(b.preferredDate).toLocaleDateString()} · {b.preferredSlot}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
              </Link>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
