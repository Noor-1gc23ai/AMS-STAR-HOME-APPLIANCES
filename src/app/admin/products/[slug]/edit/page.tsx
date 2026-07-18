"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { toast } from "sonner";
import { MultiImageUpload, ProductImageValue } from "@/components/ui/MultiImageUpload";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [images, setImages] = useState<ProductImageValue[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    categoryId: "",
    brand: "",
    description: "",
    condition: "NEW",
    price: "",
    comparePrice: "",
    stock: "0",
    isFeatured: false,
    isActive: true
  });

  useEffect(() => {
    Promise.all([
      apiFetch("/api/categories"),
      apiFetch(`/api/products/${params.slug}`)
    ])
    .then(([catRes, prodRes]: any) => {
      setCategories(catRes.data || catRes || []);
      const p = prodRes.data || prodRes;
      setFormData({
        name: p.name,
        categoryId: p.categoryId,
        brand: p.brand || "",
        description: p.description || "",
        condition: p.condition,
        price: p.price.toString(),
        comparePrice: p.comparePrice ? p.comparePrice.toString() : "",
        stock: p.stock.toString(),
        isFeatured: p.isFeatured,
        isActive: p.isActive
      });
      setImages(
        (p.images || [])
          .slice()
          .sort((a: any, b: any) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
          .map((img: any) => ({ url: img.url, alt: img.alt, isPrimary: img.isPrimary }))
      );
    })
    .catch((err: any) => toast.error(err.message || "Failed to load product"))
    .finally(() => setIsLoading(false));
  }, [params.slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await apiFetch(`/api/products/${params.slug}`, {
        method: "PATCH",
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          comparePrice: formData.comparePrice ? parseFloat(formData.comparePrice) : null,
          stock: parseInt(formData.stock),
          images: images.map((img) => ({
            url: img.url,
            alt: img.alt || formData.name,
            isPrimary: img.isPrimary ?? false,
          })),
        })
      });
      toast.success("Product updated successfully");
      router.push("/admin/products");
    } catch (err: any) {
      toast.error(err.message || "Failed to update product");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="p-8">Loading product...</div>;

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/admin/products">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Edit Product</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader><CardTitle className="text-lg">Basic Details</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Product Name *</label>
                  <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <textarea 
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={formData.description} 
                    onChange={e => setFormData({...formData, description: e.target.value})} 
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-lg">Pricing & Stock</CardTitle></CardHeader>
              <CardContent className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Selling Price (₹) *</label>
                  <Input type="number" required min="0" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Compare at Price (₹)</label>
                  <Input type="number" min="0" value={formData.comparePrice} onChange={e => setFormData({...formData, comparePrice: e.target.value})} />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium">Inventory Stock *</label>
                  <Input type="number" required min="0" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader><CardTitle className="text-lg">Organization</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category *</label>
                  <Select required value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: e.target.value})}>
                    <option value="">Select a category</option>
                    {categories.map((c: any) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Brand</label>
                  <Input value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Condition *</label>
                  <Select required value={formData.condition} onChange={e => setFormData({...formData, condition: e.target.value})}>
                    <option value="NEW">New</option>
                    <option value="SECOND_HAND">Second Hand</option>
                    <option value="REFURBISHED">Refurbished</option>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-lg">Product Photos</CardTitle></CardHeader>
              <CardContent>
                <MultiImageUpload value={images} onChange={setImages} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-lg">Status</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <label className="flex items-center gap-3 border p-3 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                  <input type="checkbox" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} className="w-4 h-4 accent-primary" />
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium">Active</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 border p-3 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                  <input type="checkbox" checked={formData.isFeatured} onChange={e => setFormData({...formData, isFeatured: e.target.checked})} className="w-4 h-4 accent-primary" />
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium">Featured</p>
                  </div>
                </label>
              </CardContent>
            </Card>

            <Button type="submit" className="w-full h-12 text-lg" disabled={isSaving}>
              {isSaving ? "Saving..." : "Update Product"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
