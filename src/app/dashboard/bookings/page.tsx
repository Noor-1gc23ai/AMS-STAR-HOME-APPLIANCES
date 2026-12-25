"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarCheck, Clock, MapPin, IndianRupee, Refrigerator, Wind, Microwave } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useApiQuery } from "@/hooks/use-api-query";

interface BookingsResponse {
  bookings: any[];
}

export default function BookingsPage() {
  // Cached + revalidated in the background — coming back to this tab from
  // "Book New Repair" no longer re-shows the skeleton for data we already had.
  const { data, isLoading } = useApiQuery<BookingsResponse>("/api/bookings");
  const bookings = data?.bookings ?? [];

  const getIcon = (type: string) => {
    switch (type) {
      case "REFRIGERATOR": return <Refrigerator className="w-5 h-5" />;
      case "WASHING_MACHINE": return <Wind className="w-5 h-5" />;
      case "MICROWAVE_OVEN": return <Microwave className="w-5 h-5" />;
      default: return <CalendarCheck className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold font-heading">My Bookings</h1>
        <Link href="/book" className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto">Book New Repair</Button>
        </Link>
      </div>
      
      {isLoading ? (
        <div className="space-y-4">
          {[1,2,3].map(i => <div key={i} className="h-40 bg-muted animate-pulse rounded-xl" />)}
        </div>
      ) : bookings.length > 0 ? (
        <div className="space-y-4">
          {bookings.map(booking => (
            <Card key={booking.id} className="overflow-hidden hover:border-primary/50 transition-colors">
              <div className="border-b bg-muted/20 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-medium">{booking.bookingNumber}</span>
                  <Badge variant={
                    booking.status === "PENDING" ? "secondary" : 
                    booking.status === "COMPLETED" ? "default" : 
                    booking.status === "CANCELLED" ? "destructive" : "outline"
                  }>
                    {booking.status}
                  </Badge>
                </div>
                <div className="text-sm text-muted-foreground">{new Date(booking.createdAt).toLocaleDateString()}</div>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6 justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                      {getIcon(booking.applianceType)}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold text-lg">{booking.applianceType.replace("_", " ")}</h3>
                      <p className="text-muted-foreground text-sm">{booking.issueCategory}</p>
                      {booking.totalAmount && (
                        <p className="font-medium flex items-center text-sm pt-2">
                          <IndianRupee className="w-3 h-3 mr-0.5" />{booking.totalAmount}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-3 justify-center md:items-end">
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarCheck className="w-4 h-4 text-muted-foreground" />
                      <span>{new Date(booking.preferredDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{booking.preferredSlot}</span>
                    </div>
                    <Link href={`/dashboard/bookings/${booking.id}`} className="mt-2 block w-full md:w-auto">
                      <Button variant="outline" className="w-full">View Details</Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="bg-muted/30 border-dashed border-2">
          <CardContent className="flex flex-col items-center justify-center p-12 text-center space-y-4">
            <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center text-muted-foreground shadow-sm">
              <CalendarCheck className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">No bookings yet</h3>
              <p className="text-muted-foreground text-sm mt-1">You haven&apos;t booked any repairs.</p>
            </div>
            <Link href="/book" className="mt-4">
              <Button>Book a Repair</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
