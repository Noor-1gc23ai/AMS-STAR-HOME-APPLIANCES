"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Plus, Search, Edit, Trash2, Store } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchProducts = () => {
    setIsLoading(true);
    apiFetch("/api/products?admin=true")
      .then((res: any) => setProducts(res.products || []))
      .catch((err: any) => toast.error(err.message || "Failed to load products"))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      (p.category?.name || "").toLowerCase().includes(q) ||
      (p.brand || "").toLowerCase().includes(q)
    );
  });

  const deleteProduct = async (slug: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await apiFetch(`/api/products/${slug}`, { method: "DELETE" });
      toast.success("Product deleted");
      fetchProducts();
    } catch (err: any) {
      toast.error(err.message || "Failed to delete product");
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Products</h1>
          <p className="text-muted-foreground text-sm">Manage inventory and listings.</p>
        </div>
        <Link href="/admin/products/new" className="w-full sm:w-auto">
          <Button className="gap-2 w-full sm:w-auto"><Plus className="w-4 h-4" /> Add Product</Button>
        </Link>
      </div>

      <Card>
        <CardHeader className="border-b p-4">
          <div className="relative sm:max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>

        {/* Desktop / tablet table */}
        <div className="overflow-x-auto hidden lg:block">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
              <tr>
                <th className="px-6 py-3 font-medium w-[80px]">Image</th>
                <th className="px-6 py-3 font-medium">Product Details</th>
                <th className="px-6 py-3 font-medium">Price</th>
                <th className="px-6 py-3 font-medium">Stock</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center">Loading...</td></tr>
              ) : filteredProducts.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">No products found</td></tr>
              ) : (
                filteredProducts.map((p) => (
                  <tr key={p.id} className="bg-background border-b hover:bg-muted/20">
                    <td className="px-6 py-4">
                      <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center overflow-hidden relative">
                        {p.images?.[0] ? (
                          <Image src={p.images[0].url} alt={p.name} fill className="object-cover" />
                        ) : (
                          <Store className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground line-clamp-1">{p.name}</div>
                      <div className="text-xs text-muted-foreground mt-1 flex gap-2">
                        <span>{p.category?.name || "Uncategorized"}</span>
                        <span>•</span>
                        <span>{p.condition.replace("_", " ")}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">₹{p.price}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={p.stock <= p.lowStockThreshold ? "text-destructive font-medium" : ""}>
                        {p.stock} in stock
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={p.isActive ? "default" : "secondary"}>
                        {p.isActive ? "Active" : "Draft"}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right space-x-1">
                      <Link href={`/admin/products/${p.slug}/edit`}>
                        <Button variant="ghost" size="icon" className="h-9 w-9"><Edit className="w-4 h-4" /></Button>
                      </Link>
                      <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive" onClick={() => deleteProduct(p.slug)} aria-label={`Delete ${p.name}`}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile card list */}
        <div className="lg:hidden divide-y">
          {isLoading ? (
            <div className="p-8 text-center text-sm text-muted-foreground">Loading...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">No products found</div>
          ) : (
            filteredProducts.map((p) => (
              <div key={p.id} className="flex items-center gap-3 p-4">
                <div className="w-14 h-14 bg-muted rounded-lg flex items-center justify-center overflow-hidden relative shrink-0">
                  {p.images?.[0] ? (
                    <Image src={p.images[0].url} alt={p.name} fill className="object-cover" />
                  ) : (
                    <Store className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground line-clamp-1">{p.name}</span>
                    <Badge variant={p.isActive ? "default" : "secondary"} className="text-[11px] shrink-0">
                      {p.isActive ? "Active" : "Draft"}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {p.category?.name || "Uncategorized"} · {p.condition.replace("_", " ")}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-medium text-sm">₹{p.price}</span>
                    <span className={`text-xs ${p.stock <= p.lowStockThreshold ? "text-destructive font-medium" : "text-muted-foreground"}`}>
                      {p.stock} in stock
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  <Link href={`/admin/products/${p.slug}/edit`}>
                    <Button variant="ghost" size="icon" className="h-9 w-9"><Edit className="w-4 h-4" /></Button>
                  </Link>
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive" onClick={() => deleteProduct(p.slug)} aria-label={`Delete ${p.name}`}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
