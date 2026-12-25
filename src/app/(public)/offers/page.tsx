"use client";

import { useApiQuery } from "@/hooks/use-api-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Clock } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function OffersPage() {
  const { data, isLoading } = useApiQuery<{ data?: any[] } | any[]>("/api/offers");
  const offers = Array.isArray(data) ? data : data?.data || [];

  return (
    <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-16 max-w-4xl">
      <div className="text-center space-y-4 mb-12">
        <Badge variant="secondary" className="px-4 py-1 text-sm bg-primary/10 text-primary border-primary/20">Special Promotions</Badge>
        <h1 className="text-4xl font-bold font-heading">Current Offers</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Save on your next repair or purchase with our limited-time deals.
        </p>
      </div>
      
      {isLoading ? (
        <div className="space-y-6">
          {[1,2,3].map(i => <div key={i} className="h-48 bg-muted animate-pulse rounded-2xl" />)}
        </div>
      ) : offers.length > 0 ? (
        <div className="grid gap-6">
          {offers.map(offer => (
            <Card key={offer.id} className="overflow-hidden border-primary/20 shadow-sm relative group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-colors" />
              <CardContent className="p-0 flex flex-col md:flex-row">
                <div className="md:w-1/3 bg-primary text-primary-foreground p-8 flex flex-col items-center justify-center text-center">
                  <div className="text-4xl font-black font-heading mb-2">
                    {offer.type === "PERCENTAGE" ? `${offer.discountValue}%` : `₹${offer.discountValue}`}
                  </div>
                  <div className="text-lg font-medium opacity-90 uppercase tracking-wider">OFF</div>
                  {offer.badge && (
                    <Badge variant="secondary" className="mt-4 bg-background/20 text-primary-foreground border-transparent hover:bg-background/20">
                      {offer.badge}
                    </Badge>
                  )}
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center relative z-10">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">{offer.title}</h3>
                  <p className="text-muted-foreground mb-6">{offer.description}</p>
                  <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between mt-auto pt-4 border-t border-border/50">
                    <div className="text-sm font-medium text-muted-foreground flex items-center justify-center sm:justify-start bg-muted/50 px-3 py-1.5 rounded-full">
                      <Clock className="w-4 h-4 mr-2 text-primary shrink-0" /> 
                      Valid till {new Date(offer.endDate).toLocaleDateString()}
                    </div>
                    <Link href="/shop" className="w-full sm:w-auto">
                      <Button className="rounded-full px-6 w-full sm:w-auto">Shop Now</Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="bg-muted/30 border-dashed border-2 py-24 text-center">
          <CardContent className="space-y-4 flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center text-muted-foreground shadow-sm">
              <AlertCircle className="w-8 h-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">No active offers</h3>
              <p className="text-muted-foreground mt-2 max-w-md mx-auto">We don&apos;t have any promotions running right now. Check back later or subscribe to our newsletter.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
