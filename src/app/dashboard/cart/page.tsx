"use client";

import { useEffect, useRef, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IndianRupee, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import Image from "next/image";

interface CartProduct {
  id: string;
  name: string;
  brand?: string | null;
  price: number;
  stock: number;
  images?: { url: string }[];
}

interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  product: CartProduct;
}

// ─────────────────────────────────────────────────────────────────────────────
// Optimistic cart updates.
//
// The previous version updated quantity by: PATCH → wait → re-fetch the
// whole cart → wait → THEN update the UI. That's two sequential network
// round-trips before the customer sees anything move — which is exactly
// what "the +/- button feels slow" describes.
//
// Now: the UI updates immediately from local state, the PATCH/DELETE fires
// in the background, and only a *failed* request rolls the UI back (with a
// toast explaining why). All quantity math uses the functional form of
// setCart so rapid clicks compute off the latest state, not a stale closure
// — clicking + five times fast won't lose increments.
// ─────────────────────────────────────────────────────────────────────────────

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Tracks in-flight requests per product so a failed request rolls back
  // to the state that existed right before *that* request, not whatever
  // the cart looks like by the time the error comes back.
  const previousStateRef = useRef<Map<string, CartItem[]>>(new Map());

  useEffect(() => {
    (async () => {
      try {
        const res: any = await apiFetch("/api/cart");
        setCart(res.data?.items || res.items || []);
      } catch (err: any) {
        toast.error(err.message || "Failed to load cart");
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const subtotal = cart.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);

  const updateQuantity = (productId: string, delta: number) => {
    let nextQuantity = 0;
    let snapshotBeforeChange: CartItem[] = [];

    setCart((prev) => {
      snapshotBeforeChange = prev;
      return prev.map((item) => {
        if (item.productId !== productId) return item;
        nextQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: nextQuantity };
      });
    });

    if (!previousStateRef.current.has(productId)) {
      previousStateRef.current.set(productId, snapshotBeforeChange);
    }

    apiFetch(`/api/cart/${productId}`, {
      method: "PATCH",
      body: JSON.stringify({ quantity: nextQuantity }),
    })
      .then(() => {
        previousStateRef.current.delete(productId);
      })
      .catch((err: any) => {
        const rollback = previousStateRef.current.get(productId);
        if (rollback) setCart(rollback);
        previousStateRef.current.delete(productId);
        toast.error(err.message || "Couldn't update quantity — restored previous value");
      });
  };

  const removeItem = (productId: string) => {
    let snapshotBeforeChange: CartItem[] = [];

    setCart((prev) => {
      snapshotBeforeChange = prev;
      return prev.filter((item) => item.productId !== productId);
    });

    apiFetch(`/api/cart/${productId}`, { method: "DELETE" })
      .then(() => {
        toast.success("Item removed");
      })
      .catch((err: any) => {
        setCart(snapshotBeforeChange);
        toast.error(err.message || "Couldn't remove item — it's back in your cart");
      });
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

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex flex-wrap justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-semibold break-words">{item.product.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.product.brand}</p>
                      </div>

                      <p className="font-bold flex items-center shrink-0">
                        <IndianRupee className="w-4 h-4" />
                        {item.product.price}
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center border rounded-md">
                        <button
                          onClick={() => updateQuantity(item.productId, -1)}
                          className="p-2"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>

                        <span className="w-8 text-center">{item.quantity}</span>

                        <button
                          onClick={() => updateQuantity(item.productId, 1)}
                          className="p-2"
                          aria-label="Increase quantity"
                          disabled={item.quantity >= item.product.stock}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.productId)}
                        className="text-red-500"
                        aria-label="Remove item"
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
                <h3 className="text-lg font-semibold">Order Summary</h3>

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
            <h3 className="text-xl font-semibold">Your cart is empty</h3>
            <p className="text-muted-foreground mt-2">
              Looks like you haven&apos;t added anything to your cart yet.
            </p>
            <Link href="/shop">
              <Button className="mt-6">Browse Shop</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
