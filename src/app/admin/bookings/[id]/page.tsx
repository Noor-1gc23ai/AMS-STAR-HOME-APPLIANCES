"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Save, MapPin, User, FileText, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AdminBookingDetail() {
  const params = useParams();
  const router = useRouter();
  const [booking, setBooking] = useState<any>(null);
  const [mechanics, setMechanics] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Editable fields
  const [status, setStatus] = useState("");
  const [mechanicId, setMechanicId] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [adminNotes, setAdminNotes] = useState("");

  useEffect(() => {
    Promise.all([
      apiFetch(`/api/bookings/${params.id}`),
      apiFetch("/api/mechanics?admin=true")
    ])
    .then(([bRes, mRes]: any) => {
      const b = bRes.data || bRes;
      setBooking(b);
      setStatus(b.status);
      setMechanicId(b.mechanicId || "");
      setTotalAmount(b.totalAmount ? b.totalAmount.toString() : "");
      setAdminNotes(b.adminNotes || "");
      setMechanics(mRes.data || mRes || []);
    })
    .catch((err: any) => toast.error(err.message || "Failed to load booking"))
    .finally(() => setIsLoading(false));
  }, [params.id]);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await apiFetch(`/api/bookings/${params.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          status,
          mechanicId: mechanicId || null,
          totalAmount: totalAmount ? parseFloat(totalAmount) : null,
          adminNotes
        })
      });
      toast.success("Booking updated successfully");
      router.refresh();
    } catch (e: any) {
      toast.error(e.message || "Failed to update booking");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="p-8">Loading...</div>;
  if (!booking) return <div className="p-8">Booking not found</div>;

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <Link href="/admin/bookings">
            <Button variant="ghost" size="icon" className="rounded-full shrink-0">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight truncate">Booking {booking.bookingNumber}</h1>
            <p className="text-muted-foreground text-sm">Manage assignment and status</p>
          </div>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="gap-2 w-full sm:w-auto">
          <Save className="w-4 h-4" /> Save Changes
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6 space-y-6">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-semibold flex items-center gap-2"><FileText className="w-5 h-5 text-primary" /> Service Details</h3>
                <Badge variant="outline">{new Date(booking.createdAt).toLocaleString()}</Badge>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-y-6 gap-x-12 p-4 bg-muted/20 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Appliance Type</p>
                  <p className="font-medium">{booking.applianceType}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Issue Category</p>
                  <p className="font-medium">{booking.issueCategory}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-sm text-muted-foreground mb-1">Customer Description</p>
                  <p className="text-sm">{booking.issueDescription || "None provided"}</p>
                </div>
              </div>

              <div className="pt-4 border-t space-y-4">
                <h4 className="font-medium">Management Actions</h4>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Update Status</label>
                    <Select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="ASSIGNED">ASSIGNED</option>
                      <option value="EN_ROUTE">EN_ROUTE</option>
                      <option value="IN_PROGRESS">IN_PROGRESS</option>
                      <option value="COMPLETED">COMPLETED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Assign Mechanic</label>
                    <Select
                      value={mechanicId}
                      onChange={(e) => setMechanicId(e.target.value)}
                    >
                      <option value="">-- Unassigned --</option>
                      {mechanics.map((m: any) => (
                        <option key={m.id} value={m.id}>{m.name} (Rating: {m.rating})</option>
                      ))}
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Total Amount (₹)</label>
                    <Input 
                      type="number" 
                      placeholder="0.00" 
                      value={totalAmount}
                      onChange={(e) => setTotalAmount(e.target.value)}
                    />
                  </div>
                  
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-sm font-medium">Admin Notes (Private)</label>
                    <textarea 
                      className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                      placeholder="Internal notes about this booking..."
                      value={adminNotes}
                      onChange={(e) => setAdminNotes(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2"><User className="w-5 h-5 text-primary" /> Customer Info</h3>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Name:</span> {booking.customer?.name}</p>
                <p><span className="font-medium">Email:</span> {booking.customer?.email}</p>
                <p><span className="font-medium">Phone:</span> {booking.customer?.phone || "N/A"}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2"><MapPin className="w-5 h-5 text-primary" /> Location & Time</h3>
              <div className="bg-primary/5 p-3 rounded-lg border border-primary/20">
                <p className="font-medium text-primary text-sm mb-1">Requested Slot</p>
                <p className="text-sm">{new Date(booking.preferredDate).toLocaleDateString()}</p>
                <p className="text-sm font-medium">{booking.preferredSlot}</p>
              </div>
              <div className="text-sm space-y-1 mt-4">
                {booking.address ? (
                  <>
                    <p>{booking.address.street}</p>
                    <p>{booking.address.area}, {booking.address.city}</p>
                    <p>{booking.address.state} - {booking.address.pincode}</p>
                    {booking.address.landmark && <p className="text-muted-foreground mt-2">Landmark: {booking.address.landmark}</p>}
                  </>
                ) : (
                  <p className="text-muted-foreground italic">Inline address used</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
