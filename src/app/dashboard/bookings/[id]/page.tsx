"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarCheck, Clock, MapPin, IndianRupee, ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function BookingDetailPage() {
  const params = useParams();
  const [booking, setBooking] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      apiFetch(`/api/bookings/${params.id}`)
        .then((res: any) => setBooking(res.data || res))
        .catch((err: any) => toast.error(err.message || "Failed to load booking"))
        .finally(() => setIsLoading(false));
    }
  }, [params.id]);

  if (isLoading) {
    return <div className="space-y-4">
      <div className="h-8 w-32 bg-muted animate-pulse rounded" />
      <div className="h-64 bg-muted animate-pulse rounded-xl" />
    </div>;
  }

  if (!booking) {
    return (
      <div className="text-center py-16 space-y-4">
        <p className="text-muted-foreground">We couldn&apos;t find that booking.</p>
        <Link href="/dashboard/bookings">
          <Button variant="outline">Back to My Bookings</Button>
        </Link>
      </div>
    );
  }

  const steps = [
    { id: "PENDING", label: "Booking Received" },
    { id: "ASSIGNED", label: "Mechanic Assigned" },
    { id: "EN_ROUTE", label: "En Route" },
    { id: "IN_PROGRESS", label: "In Progress" },
    { id: "COMPLETED", label: "Completed" }
  ];

  const currentStepIndex = steps.findIndex(s => s.id === booking.status) || 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/bookings">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-heading">Booking {booking.bookingNumber}</h1>
          <p className="text-muted-foreground text-sm">Placed on {new Date(booking.createdAt).toLocaleDateString()}</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6 md:p-8">
          {/* Status Timeline */}
          <div className="mb-12">
            <div className="flex justify-between items-center relative">
              <div className="absolute left-0 top-4 -translate-y-1/2 w-full h-1 bg-muted z-0 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${(Math.max(0, currentStepIndex) / (steps.length - 1)) * 100}%` }}
                />
              </div>
              {steps.map((step, idx) => {
                const isCompleted = idx <= currentStepIndex;
                const isCurrent = idx === currentStepIndex;
                return (
                  <div key={step.id} className="relative z-10 flex flex-col items-center bg-card px-1.5 sm:px-2 text-center max-w-[84px]">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-colors",
                      isCompleted ? "bg-primary border-primary text-primary-foreground" : "border-muted bg-background text-muted-foreground"
                    )}>
                      {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                    </div>
                    <span className={cn(
                      "text-xs mt-2 font-medium hidden md:block leading-tight",
                      isCurrent ? "text-primary" : isCompleted ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Service Details</h3>
                <div className="space-y-4 bg-muted/20 p-4 rounded-xl border border-border/50">
                  <div className="flex justify-between gap-4 pb-3 border-b border-border/50">
                    <span className="text-muted-foreground text-sm shrink-0">Appliance</span>
                    <span className="font-medium text-right">{booking.applianceType.replace("_", " ")}</span>
                  </div>
                  <div className="flex justify-between gap-4 pb-3 border-b border-border/50">
                    <span className="text-muted-foreground text-sm shrink-0">Issue</span>
                    <span className="font-medium text-right">{booking.issueCategory}</span>
                  </div>
                  {booking.issueDescription && (
                    <div className="flex justify-between pb-3 border-b border-border/50">
                      <span className="text-muted-foreground text-sm">Notes</span>
                      <span className="font-medium text-right max-w-[60%] text-sm">{booking.issueDescription}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground text-sm">Payment Method</span>
                    <span className="font-medium">{booking.paymentMethod}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Schedule & Location</h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <CalendarCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date & Time</p>
                      <p className="font-medium">{new Date(booking.preferredDate).toLocaleDateString()} &middot; {booking.preferredSlot}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Address</p>
                      <p className="font-medium text-sm leading-relaxed max-w-[200px]">
                        {booking.address ? `${booking.address.street}, ${booking.address.area}, ${booking.address.pincode}` : "Address provided directly"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {booking.mechanic && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">Assigned Mechanic</h3>
                  <div className="p-4 border rounded-xl flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center font-bold text-accent-foreground text-xl">
                      {booking.mechanic.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium">{booking.mechanic.name}</p>
                      <p className="text-sm text-muted-foreground">Mechanic will call when en route</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {booking.totalAmount && (
            <div className="mt-8 pt-6 border-t flex justify-between items-center bg-primary/5 p-4 rounded-xl">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Total Amount</p>
                <p className="text-2xl font-bold text-primary flex items-center">
                  <IndianRupee className="w-5 h-5 mr-1" /> {booking.totalAmount}
                </p>
              </div>
              <Badge variant={booking.paymentStatus === "PAID" ? "default" : "outline"} className="text-sm py-1.5">
                {booking.paymentStatus}
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
