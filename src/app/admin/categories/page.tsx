"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tags, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [newCatName, setNewCatName] = useState("");

  const fetchCategories = () => {
    setIsLoading(true);
    apiFetch("/api/categories")
      .then((res: any) => setCategories(res.data || res || []))
      .catch((err: any) => toast.error(err.message || "Failed to load categories"))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    try {
      setIsCreating(true);
      await apiFetch("/api/categories", {
        method: "POST",
        body: JSON.stringify({ name: newCatName })
      });
      toast.success("Category created");
      setNewCatName("");
      fetchCategories();
    } catch (err: any) {
      toast.error(err.message || "Failed to create category");
    } finally {
      setIsCreating(false);
    }
  };

  const deleteCategory = async (id: string) => {
    if (!confirm("Remove this category? Products in it will keep their data but the category will be hidden.")) return;
    try {
      await apiFetch(`/api/categories/${id}`, { method: "DELETE" });
      toast.success("Category removed");
      fetchCategories();
    } catch (err: any) {
      toast.error(err.message || "Failed to remove category");
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Categories</h1>
          <p className="text-muted-foreground text-sm">Manage shop categories.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Add New Category</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreate} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category Name</label>
                  <Input required value={newCatName} onChange={e => setNewCatName(e.target.value)} placeholder="e.g. Air Conditioners" />
                </div>
                <Button type="submit" className="w-full" disabled={isCreating}>
                  {isCreating ? "Adding..." : "Add Category"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:col-span-2">
          <Card>
            <div className="overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
                  <tr>
                    <th className="px-6 py-3 font-medium">Name</th>
                    <th className="px-6 py-3 font-medium">Products Count</th>
                    <th className="px-6 py-3 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr><td colSpan={3} className="px-6 py-8 text-center">Loading...</td></tr>
                  ) : categories.length === 0 ? (
                    <tr><td colSpan={3} className="px-6 py-8 text-center text-muted-foreground">No categories found</td></tr>
                  ) : (
                    categories.map((c) => (
                      <tr key={c.id} className="bg-background border-b hover:bg-muted/20">
                        <td className="px-6 py-4 font-medium flex items-center gap-2">
                          <Tags className="w-4 h-4 text-muted-foreground" />
                          {c.name}
                          {!c.isActive && (
                            <span className="px-2 py-0.5 rounded-full bg-muted text-xs text-muted-foreground">Hidden</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {c._count?.products || 0}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                            onClick={() => deleteCategory(c.id)}
                            aria-label={`Remove ${c.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
