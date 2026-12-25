"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiFetch } from "@/lib/fetcher";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { IndianRupee, ShieldCheck, Truck, ShoppingCart, Info, Star } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (params.slug) {
      apiFetch(`/api/products/${params.slug}`)
      .then((res: any) => setProduct(res))
        .catch(console.error)
        .finally(() => setIsLoading(false));
    }
  }, [params.slug]);

  const addToCart = async () => {
    try {
      await apiFetch("/api/cart", {
        method: "POST",
        body: JSON.stringify({ productId: product.id, quantity: 1 })
      });
      toast.success("Added to cart");
    } catch (e: any) {
      toast.error(e.message || "Failed to add to cart");
    }
  };

  const addToWishlist = async () => {
    try {
      await apiFetch("/api/wishlist", {
        method: "POST",
        body: JSON.stringify({ productId: product.id })
      });
      toast.success("Added to wishlist");
    } catch (e: any) {
      toast.error(e.message || "Failed to add to wishlist");
    }
  };

  if (isLoading) return <div className="container mx-auto px-4 pt-28 pb-24 text-center">Loading product...</div>;
  if (!product) return <div className="container mx-auto px-4 pt-28 pb-24 text-center">Product not found</div>;

  return (
    <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-16 max-w-6xl">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-muted rounded-2xl overflow-hidden relative border border-border/50">
            {product.images && product.images.length > 0 ? (
              <img 
                src={product.images[activeImage].url} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">No image available</div>
            )}
            {product.condition !== "NEW" && (
              <Badge className="absolute top-4 left-4 text-sm px-3 py-1 shadow-sm">
                {product.condition.replace("_", " ")}
              </Badge>
            )}
          </div>
          {product.images && product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {product.images.map((img: any, idx: number) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 ${activeImage === idx ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"}`}
                >
                  <img src={img.url} className="w-full h-full object-cover" alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="space-y-2 mb-6">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider">{product.brand}</p>
            <h1 className="text-3xl md:text-4xl font-bold font-heading">{product.name}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground pt-1">
              <div className="flex items-center text-amber-500">
                <Star className="w-4 h-4 fill-amber-500 mr-1" />
                <span className="font-medium text-foreground">{product.rating}</span>
                <span className="ml-1">({product.reviewCount} reviews)</span>
              </div>
              <span>•</span>
              <span>SKU: {product.sku || "N/A"}</span>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-end gap-4">
              <span className="text-4xl font-bold text-foreground flex items-center">
                <IndianRupee className="w-8 h-8 mr-1" />{product.price}
              </span>
              {product.comparePrice && product.comparePrice > product.price && (
                <span className="text-xl text-muted-foreground line-through flex items-center mb-1">
                  <IndianRupee className="w-5 h-5" />{product.comparePrice}
                </span>
              )}
            </div>
            {product.stock <= product.lowStockThreshold && product.stock > 0 && (
              <p className="text-sm font-medium text-destructive">Only {product.stock} left in stock - order soon.</p>
            )}
            {product.stock <= 0 && (
              <p className="text-sm font-medium text-destructive bg-destructive/10 p-2 rounded-md inline-block">Out of stock</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8">
            <Button 
              size="lg" 
              className="flex-1 rounded-full h-14 text-base sm:text-lg" 
              onClick={addToCart}
              disabled={product.stock <= 0}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-14 px-8" onClick={addToWishlist}>
              Wishlist
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 py-6 border-y">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-sm">
                <p className="font-medium">Warranty</p>
                <p className="text-muted-foreground">90 Days</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Truck className="w-5 h-5" />
              </div>
              <div className="text-sm">
                <p className="font-medium">Delivery</p>
                <p className="text-muted-foreground">Next Day (Bengaluru)</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" /> Product Details
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {product.description || "No description provided."}
            </p>
            
            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <div className="mt-6 border rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                  <tbody>
                    {Object.entries(product.specifications).map(([key, val]: [string, any], idx) => (
                      <tr key={key} className={idx % 2 === 0 ? "bg-muted/30" : "bg-background"}>
                        <td className="p-3 font-medium border-r w-1/3">{key}</td>
                        <td className="p-3 text-muted-foreground">{val.toString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
