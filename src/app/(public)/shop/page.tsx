"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IndianRupee, Store, Filter } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useApiQuery } from "@/hooks/use-api-query";

interface ProductListResponse {
  products: any[];
}

export default function ShopPage() {
  // Cached: revisiting /shop after viewing a product shows the same list
  // instantly instead of re-running the full loading skeleton every time.
  const { data, isLoading } = useApiQuery<ProductListResponse>("/api/products");
  const products = data?.products ?? [];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold font-heading">Shop Appliances & Parts</h1>
          <p className="text-muted-foreground text-lg">Quality checked, second-hand and refurbished home appliances.</p>
        </div>
        <Button variant="outline" className="gap-2"><Filter className="w-4 h-4" /> Filters</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="hidden md:block space-y-6">
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">Categories</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center justify-between cursor-pointer hover:text-foreground"><span>Refrigerators</span><span>12</span></div>
              <div className="flex items-center justify-between cursor-pointer hover:text-foreground"><span>Washing Machines</span><span>8</span></div>
              <div className="flex items-center justify-between cursor-pointer hover:text-foreground"><span>Microwaves</span><span>5</span></div>
              <div className="flex items-center justify-between cursor-pointer hover:text-foreground"><span>Spare Parts</span><span>42</span></div>
            </div>
          </div>
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">Condition</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <label className="flex items-center gap-2 cursor-pointer hover:text-foreground"><input type="checkbox" className="rounded" /> Refurbished</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-foreground"><input type="checkbox" className="rounded" /> Second Hand</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-foreground"><input type="checkbox" className="rounded" /> New</label>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => <div key={i} className="aspect-[4/5] bg-muted animate-pulse rounded-xl" />)}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => (
                <Link key={product.id} href={`/shop/${product.slug}`}>
                  <Card className="overflow-hidden group hover:border-primary/50 transition-all hover:shadow-md cursor-pointer h-full flex flex-col">
                    <div className="aspect-square bg-muted/30 relative overflow-hidden flex items-center justify-center">
                      {product.images?.[0] ? (
                         <img src={product.images[0].url} alt={product.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <Store className="w-12 h-12 text-muted-foreground/30" />
                      )}
                      {product.condition !== "NEW" && (
                        <Badge className="absolute top-3 left-3 bg-background text-foreground border shadow-sm">
                          {product.condition.replace("_", " ")}
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-5 flex-1 flex flex-col">
                      <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">{product.brand}</p>
                      <h3 className="font-semibold text-lg line-clamp-2 mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center font-bold text-lg">
                          <IndianRupee className="w-4 h-4" />{product.price}
                        </div>
                        {product.comparePrice && product.comparePrice > product.price && (
                          <span className="text-sm text-muted-foreground line-through flex items-center">
                            <IndianRupee className="w-3 h-3" />{product.comparePrice}
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-24 text-center text-muted-foreground">
              <Store className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <h3 className="text-xl font-medium text-foreground">No products found</h3>
              <p>Try adjusting your filters or search terms.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
