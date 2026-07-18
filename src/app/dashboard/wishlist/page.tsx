"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IndianRupee, Store, Heart, Trash2, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchWishlist = () => {
    setIsLoading(true);
    apiFetch("/api/wishlist")
      .then((res: any) => setWishlist(res.data || res || []))
      .catch((err: any) => toast.error(err.message || "Failed to load wishlist"))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const removeFromWishlist = async (productId: string) => {
    try {
      await apiFetch(`/api/wishlist/${productId}`, { method: "DELETE" });
      fetchWishlist();
      toast.success("Removed from wishlist");
    } catch (e: any) {
      toast.error("Failed to remove item");
    }
  };

  const addToCart = async (productId: string) => {
    try {
      await apiFetch("/api/cart", {
        method: "POST",
        body: JSON.stringify({ productId, quantity: 1 })
      });
      toast.success("Added to cart");
    } catch (e: any) {
      toast.error("Failed to add to cart");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-heading">My Wishlist</h1>
      
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => <div key={i} className="aspect-square bg-muted animate-pulse rounded-xl" />)}
        </div>
      ) : wishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item) => (
            <Card key={item.id} className="overflow-hidden group h-full flex flex-col">
              <div className="aspect-square bg-muted/30 relative flex items-center justify-center">
                {item.product.images?.[0] ? (
                  <img src={item.product.images[0].url} alt={item.product.name} className="object-cover w-full h-full" />
                ) : (
                  <Store className="w-12 h-12 text-muted-foreground/30" />
                )}
                <button 
                  onClick={() => removeFromWishlist(item.productId)}
                  className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur-sm rounded-full text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <CardContent className="p-5 flex-1 flex flex-col">
                <h3 className="font-semibold text-lg line-clamp-2 mb-2"><Link href={`/shop/${item.product.slug}`}>{item.product.name}</Link></h3>
                <div className="flex items-center font-bold text-lg mb-4 text-primary">
                  <IndianRupee className="w-4 h-4" />{item.product.price}
                </div>
                <Button 
                  onClick={() => addToCart(item.productId)} 
                  className="w-full mt-auto" 
                  disabled={!item.product.isActive || item.product.stock <= 0}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  {item.product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="bg-muted/30 border-dashed border-2 py-16">
          <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center text-muted-foreground shadow-sm">
              <Heart className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Your wishlist is empty</h3>
              <p className="text-muted-foreground mt-1">Save items you like to buy them later.</p>
            </div>
            <Link href="/shop" className="mt-4">
              <Button>Browse Shop</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
