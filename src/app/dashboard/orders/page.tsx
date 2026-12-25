"use client";

import { useApiQuery } from "@/hooks/use-api-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IndianRupee, ShoppingBag } from "lucide-react";

export default function CustomerOrdersPage() {
  const { data, isLoading } = useApiQuery<{ orders?: any[]; data?: any[] }>("/api/orders");
  const orders = data?.orders || data?.data || [];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-heading">My Orders</h1>
      
      {isLoading ? (
        <div className="space-y-4">
          {[1,2].map(i => <div key={i} className="h-32 bg-muted animate-pulse rounded-xl" />)}
        </div>
      ) : orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map(order => (
            <Card key={order.id} className="overflow-hidden">
              <div className="border-b bg-muted/20 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-mono font-medium">{order.orderNumber}</span>
                  <span className="text-sm text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <Badge variant={order.status === "DELIVERED" ? "default" : "secondary"}>
                  {order.status}
                </Badge>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6 justify-between">
                  <div className="space-y-3 flex-1">
                    {order.items?.map((item: any) => (
                      <div key={item.id} className="flex gap-4 items-center">
                        <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center">
                          <ShoppingBag className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{item.productName}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity} × ₹{item.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col items-end justify-center pt-4 md:pt-0 md:pl-6 md:border-l">
                    <p className="text-sm text-muted-foreground mb-1">Order Total</p>
                    <p className="text-xl font-bold flex items-center text-primary">
                      <IndianRupee className="w-4 h-4 mr-1" /> {order.total}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{order.paymentMethod} • {order.paymentStatus}</p>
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
              <ShoppingBag className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">No orders yet</h3>
              <p className="text-muted-foreground text-sm mt-1">You haven&apos;t purchased anything from the shop.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
