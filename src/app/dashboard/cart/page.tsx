"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IndianRupee, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import Image from "next/image";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCart = async (showLoader = true) => {
  if (showLoader) {
    setIsLoading(true);
  }

    try {
      const res: any = await apiFetch("/api/cart");

      setCart(res.data?.items || res.items || []);
      setSubtotal(res.data?.subtotal || res.subtotal || 0);
      setCount(res.data?.count || res.count || 0);
    } catch (err: any) {
      toast.error(err.message || "Failed to load cart");
    } finally {
  if (showLoader) {
    setIsLoading(false);
  }
}
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity < 1) return;

    try {
      await apiFetch(`/api/cart/${productId}`, {
        method: "PATCH",
        body: JSON.stringify({ quantity }),
      });

      fetchCart(false);
   } catch (e: any) {
  toast.error(e.message || "Failed to update cart");
}
  };

  const removeItem = async (productId: string) => {
    try {
      await apiFetch(`/api/cart/${productId}`, {
        method: "DELETE",
      });

      fetchCart(false);
      toast.success("Item removed");
    } catch (e: any) {
      toast.error("Failed to remove item");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-heading">Shopping Cart</h1>

      {isLoading ? (
        <div className="h-64 bg-muted animate-pulse rounded-xl" />
      ) : cart.length > 0 ? (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                <CardContent className="p-4 flex gap-4">
                  <div className="w-24 h-24 bg-muted rounded-md shrink-0 relative overflow-hidden">
                    {item.product.images?.[0] ? (
                      <Image
                        src={item.product.images[0].url}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                        No image
                      </div>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-semibold">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {item.product.brand}
                        </p>
                      </div>

                      <p className="font-bold flex items-center">
                        <IndianRupee className="w-4 h-4" />
                        {item.product.price}
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center border rounded-md">

  <button
    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
    className="p-2"
  >
    <Minus className="w-3 h-3" />
  </button>

  <span className="w-8 text-center">
    {item.quantity}
  </span>

  <button
    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
    className="p-2"
  >
    <Plus className="w-3 h-3" />
  </button>

</div>

                     
                      <button
  onClick={() => removeItem(item.productId)}
  className="text-red-500"
>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div>
            <Card className="sticky top-24">
              <CardContent className="p-6 space-y-6">
                <h3 className="text-lg font-semibold">
                  Order Summary
                </h3>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-green-600">Free</span>
                  </div>

                  <div className="border-t pt-4 flex justify-between font-bold">
                    <span>Total</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                </div>

                <Link href="/checkout">
                  <Button className="w-full">
                    Proceed to Checkout
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <Card className="py-16">
          <CardContent className="text-center">
            <h3 className="text-xl font-semibold">
              Your cart is empty
            </h3>

            <p className="text-muted-foreground mt-2">
              Looks like you haven&apos;t added anything to your cart yet.
            </p>

            <Link href="/shop">
              <Button className="mt-6">
                Browse Shop
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}