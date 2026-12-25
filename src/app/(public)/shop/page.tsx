"use client";

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IndianRupee, Store, Filter } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useApiQuery } from "@/hooks/use-api-query";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface ProductListResponse {
  products: any[];
}

const CONDITIONS = [
  { value: "REFURBISHED", label: "Refurbished" },
  { value: "SECOND_HAND", label: "Second Hand" },
  { value: "NEW", label: "New" },
];

export default function ShopPage() {
  const { data, isLoading } = useApiQuery<ProductListResponse>("/api/products");
  const products = useMemo(() => data?.products ?? [], [data]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) {
      const name = p.category?.name || "Other";
      map.set(name, (map.get(name) || 0) + 1);
    }
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [products]);

  const toggleCondition = (val: string) => {
    setSelectedConditions((prev) =>
      prev.includes(val) ? prev.filter((c) => c !== val) : [...prev, val]
    );
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (selectedConditions.length > 0 && !selectedConditions.includes(p.condition)) {
        return false;
      }
      if (selectedCategory && (p.category?.name || "Other") !== selectedCategory) {
        return false;
      }
      return true;
    });
  }, [products, selectedConditions, selectedCategory]);

  const activeFilterCount = selectedConditions.length + (selectedCategory ? 1 : 0);

  const clearFilters = () => {
    setSelectedConditions([]);
    setSelectedCategory(null);
  };

  const FilterPanel = (
    <div className="space-y-6">
      {categories.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-base">Categories</h3>
          <div className="space-y-1.5 text-sm">
            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              className={cn(
                "w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg transition-colors text-left",
                selectedCategory === null
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              )}
            >
              <span>All Categories</span>
              <span>{products.length}</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) => (prev === cat.name ? null : cat.name))
                }
                className={cn(
                  "w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg transition-colors text-left",
                  selectedCategory === cat.name
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                )}
              >
                <span className="truncate">{cat.name}</span>
                <span>{cat.count}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <h3 className="font-semibold text-base">Condition</h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          {CONDITIONS.map((cond) => (
            <label
              key={cond.value}
              className="flex items-center gap-2.5 cursor-pointer hover:text-foreground py-0.5"
            >
              <input
                type="checkbox"
                checked={selectedConditions.includes(cond.value)}
                onChange={() => toggleCondition(cond.value)}
                className="rounded accent-primary w-4 h-4"
              />
              <span>{cond.label}</span>
            </label>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <Button variant="ghost" size="sm" onClick={clearFilters} className="w-full">
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-16">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold font-heading">
            Shop Appliances &amp; Parts
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg">
            Quality checked, second-hand and refurbished home appliances.
          </p>
        </div>

        {/* Mobile filter sheet trigger */}
        <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="gap-2 md:hidden">
              <Filter className="w-4 h-4" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 max-w-[85vw] overflow-y-auto">
            <SheetHeader className="mb-6">
              <SheetTitle>Filter Products</SheetTitle>
            </SheetHeader>
            {FilterPanel}
          </SheetContent>
        </Sheet>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="hidden md:block">
          <div className="sticky top-24 bg-card border border-border/60 rounded-2xl p-5 shadow-sm">
            {FilterPanel}
          </div>
        </aside>

        <div className="md:col-span-3">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="aspect-[4/5] bg-muted animate-pulse rounded-xl" />
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Link key={product.id} href={`/shop/${product.slug}`}>
                  <Card className="overflow-hidden group hover:border-primary/50 transition-all hover:shadow-md cursor-pointer h-full flex flex-col">
                    <div className="aspect-square bg-muted/30 relative overflow-hidden flex items-center justify-center">
                      {product.images?.[0] ? (
                        <img
                          src={product.images[0].url}
                          alt={product.name}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                        />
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
                      <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                        {product.brand}
                      </p>
                      <h3 className="font-semibold text-lg line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <div className="mt-auto flex items-center justify-between gap-2">
                        <div className="flex items-center font-bold text-lg">
                          <IndianRupee className="w-4 h-4" />
                          {product.price}
                        </div>
                        {product.comparePrice && product.comparePrice > product.price && (
                          <span className="text-sm text-muted-foreground line-through flex items-center">
                            <IndianRupee className="w-3 h-3" />
                            {product.comparePrice}
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center text-muted-foreground">
              <Store className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <h3 className="text-xl font-medium text-foreground">No products found</h3>
              <p className="mt-1">Try adjusting your filters or check back later.</p>
              {activeFilterCount > 0 && (
                <Button variant="outline" size="sm" onClick={clearFilters} className="mt-4">
                  Clear Filters
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
