"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IndianRupee, CreditCard, Banknote, ShieldCheck, Truck, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useState<any[]>([]);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("CASH");
  const [isLoading, setIsLoading] = useState(true);
  const [isPlacing, setIsPlacing] = useState(false);

  useEffect(() => {
    Promise.all([
      apiFetch("/api/cart"),
      apiFetch("/api/addresses")
    ])
    .then(([cartRes, addrRes]: any) => {
      const items = cartRes.items || cartRes.data || [];
      if (items.length === 0) {
        router.push("/dashboard/cart");
        return;
      }
      setCart(items);
      const addrs = addrRes.data || addrRes || [];
      setAddresses(addrs);
      if (addrs.length > 0) {
        const def = addrs.find((a: any) => a.isDefault);
        setSelectedAddress(def ? def.id : addrs[0].id);
      }
    })
    .catch((err: any) => {
      toast.error(err.message || "Failed to load checkout data");
    })
    .finally(() => setIsLoading(false));
  }, [router]);

  const subtotal = cart.reduce((acc, item) => acc + (parseFloat(item.product.price) * item.quantity), 0);

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      toast.error("Please select a delivery address");
      return;
    }
    
    setIsPlacing(true);
    try {
      const res = await apiFetch("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          items: cart.map(item => ({
            productId: item.productId,
            quantity: item.quantity
          })),
          addressId: selectedAddress,
          paymentMethod,
          notes: ""
        })
      });
      // Clear cart
      await apiFetch("/api/cart?clear=true", { method: "DELETE" }).catch(() => {});
      
      toast.success("Order placed successfully!");
      router.push("/dashboard/orders");
    } catch (err: any) {
      toast.error(err.message || "Failed to place order");
    } finally {
      setIsPlacing(false);
    }
  };

  if (isLoading) return <div className="container mx-auto px-4 pt-28 pb-24 text-center">Loading checkout...</div>;

  return (
    <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-16 max-w-6xl">
      <h1 className="text-3xl font-bold font-heading mb-8">Secure Checkout</h1>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="border-b bg-muted/20">
              <CardTitle className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">1</span>
                Delivery Address
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {addresses.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  {addresses.map((addr: any) => (
                    <div 
                      key={addr.id}
                      onClick={() => setSelectedAddress(addr.id)}
                      className={`border-2 rounded-xl p-4 cursor-pointer transition-colors ${selectedAddress === addr.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-semibold">{addr.label}</span>
                        {selectedAddress === addr.id && <CheckCircle2 className="w-5 h-5 text-primary" />}
                      </div>
                      <p className="text-sm text-muted-foreground">{addr.street}, {addr.area}</p>
                      <p className="text-sm text-muted-foreground">{addr.city}, {addr.pincode}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-muted-foreground mb-4">You don&apos;t have any saved addresses.</p>
                  <Link href="/dashboard/addresses">
                    <Button variant="outline">Add New Address</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b bg-muted/20">
              <CardTitle className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">2</span>
                Payment Method
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <label className={`flex items-center justify-between border-2 p-4 rounded-xl cursor-pointer transition-colors ${paymentMethod === "CASH" ? "border-primary bg-primary/5" : "hover:border-primary/50"}`}>
                  <div className="flex items-center gap-3">
                    <Banknote className={`w-6 h-6 ${paymentMethod === "CASH" ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="font-medium">Cash on Delivery</span>
                  </div>
                  <input type="radio" checked={paymentMethod === "CASH"} onChange={() => setPaymentMethod("CASH")} className="w-5 h-5 accent-primary" />
                </label>
                <label className={`flex items-center justify-between border-2 p-4 rounded-xl cursor-pointer transition-colors ${paymentMethod === "UPI" ? "border-primary bg-primary/5" : "hover:border-primary/50"}`}>
                  <div className="flex items-center gap-3">
                    <CreditCard className={`w-6 h-6 ${paymentMethod === "UPI" ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="font-medium">UPI / Online Payment</span>
                  </div>
                  <input type="radio" checked={paymentMethod === "UPI"} onChange={() => setPaymentMethod("UPI")} className="w-5 h-5 accent-primary" />
                </label>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="sticky top-24 border-primary/20 shadow-md">
            <CardHeader className="bg-primary/5 border-b pb-4">
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4 max-h-[30vh] overflow-y-auto pr-2">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between gap-4 text-sm">
                    <div className="flex-1">
                      <span className="font-medium line-clamp-1">{item.product.name}</span>
                      <span className="text-muted-foreground">Qty: {item.quantity}</span>
                    </div>
                    <span className="font-medium">₹{parseFloat(item.product.price) * item.quantity}</span>
                  </div>
                ))}
              </div>
              
              <div className="space-y-3 pt-4 border-t text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-green-600 font-medium">Free Delivery</span>
                </div>
                <div className="flex justify-between font-bold text-xl pt-4 border-t">
                  <span>Total</span>
                  <span className="text-primary">₹{subtotal.toFixed(2)}</span>
                </div>
              </div>

              <Button 
                className="w-full h-14 text-lg rounded-xl" 
                onClick={handlePlaceOrder}
                disabled={isPlacing || !selectedAddress}
              >
                {isPlacing ? "Processing..." : `Pay ₹${subtotal.toFixed(2)}`}
              </Button>

              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2">
                <ShieldCheck className="w-4 h-4" />
                Secure encrypted checkout
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
