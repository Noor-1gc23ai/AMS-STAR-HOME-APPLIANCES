"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { MultiImageUpload, ProductImageValue } from "@/components/ui/MultiImageUpload";

type Category = {
  id: string;
  name: string;
};

export default function AddProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isSaving, setIsSaving] = useState(false);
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
    apiFetch<Category[]>("/api/categories")
      .then((res: any) => setCategories(res.data || res || []))
      .catch((err: any) => toast.error(err.message || "Failed to load categories"));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await apiFetch("/api/products", {
        method: "POST",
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
      toast.success("Product created successfully");
      router.push("/admin/products");
    } catch (err: any) {
      toast.error(err.message || "Failed to create product");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/products">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Add Product</h1>
            <p className="text-muted-foreground text-sm">Create a new item in the shop</p>
          </div>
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
                  <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Whirlpool 240L Double Door" />
                </div>
                <div className="space-y-2">
  <label className="text-sm font-medium">Description</label>
  <Textarea
    className="min-h-[120px]"
    value={formData.description}
    onChange={(e) =>
      setFormData({ ...formData, description: e.target.value })
    }
    placeholder="Describe the product..."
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
  <CardHeader>
    <CardTitle className="text-lg">
      Organization
    </CardTitle>
  </CardHeader>

  <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category *</label>
                  <Select required value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: e.target.value})}>
                    <option value="">Select a category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Brand</label>
                  <Input value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} placeholder="e.g. Samsung" />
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
              <CardHeader>
                <CardTitle className="text-lg">Product Photos</CardTitle>
              </CardHeader>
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
                    <p className="text-xs text-muted-foreground">Product is visible on the store.</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 border p-3 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                  <input type="checkbox" checked={formData.isFeatured} onChange={e => setFormData({...formData, isFeatured: e.target.checked})} className="w-4 h-4 accent-primary" />
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium">Featured</p>
                    <p className="text-xs text-muted-foreground">Show on the homepage.</p>
                  </div>
                </label>
              </CardContent>
            </Card>

            <Button type="submit" className="w-full h-12 text-lg" disabled={isSaving}>
              {isSaving ? "Saving..." : "Save Product"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
