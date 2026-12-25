"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Plus, Trash2, Tag } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export default function AdminOffersPage() {
  const [offers, setOffers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  
  const [formData, setFormData] = useState({
    title: "",
    type: "PERCENTAGE",
    discountValue: "",
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    productIds: []
  });

  const fetchOffers = () => {
    setIsLoading(true);
    apiFetch("/api/offers")
      .then((res: any) => setOffers(res.data || res || []))
      .catch((err: any) => toast.error(err.message || "Failed to load offers"))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsCreating(true);
      await apiFetch("/api/offers", {
        method: "POST",
        body: JSON.stringify({
          ...formData,
          discountValue: parseFloat(formData.discountValue),
          startDate: new Date(formData.startDate).toISOString(),
          endDate: new Date(formData.endDate).toISOString()
        })
      });
      toast.success("Offer created");
      fetchOffers();
      setFormData({
        ...formData,
        title: "",
        discountValue: ""
      });
    } catch (err: any) {
      toast.error(err.message || "Failed to create offer");
    } finally {
      setIsCreating(false);
    }
  };

  const deleteOffer = async (id: string) => {
    if (!confirm("Remove this offer?")) return;
    try {
      await apiFetch(`/api/offers/${id}`, { method: "DELETE" });
      fetchOffers();
      toast.success("Offer deleted");
    } catch (e: any) {
      toast.error("Failed to delete offer");
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Offers & Promotions</h1>
          <p className="text-muted-foreground text-sm">Manage shop discounts and campaigns.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader><CardTitle className="text-lg">Create New Offer</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={handleCreate} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Offer Title *</label>
                  <Input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Summer Sale 2024" />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Type *</label>
                    <Select required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                      <option value="PERCENTAGE">Percentage %</option>
                      <option value="FLAT">Flat Amount ₹</option>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Value *</label>
                    <Input type="number" required min="1" value={formData.discountValue} onChange={e => setFormData({...formData, discountValue: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Start Date *</label>
                    <Input type="date" required value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">End Date *</label>
                    <Input type="date" required value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} />
                  </div>
                </div>

                <Button type="submit" className="w-full mt-2" disabled={isCreating}>
                  {isCreating ? "Creating..." : "Launch Offer"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-4">
          {isLoading ? (
            <div className="h-32 bg-muted animate-pulse rounded-xl" />
          ) : offers.length === 0 ? (
            <div className="p-8 text-center bg-muted/20 border-2 border-dashed rounded-xl text-muted-foreground">
              <Tag className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No active offers found</p>
            </div>
          ) : (
            offers.map(offer => (
              <Card key={offer.id}>
                <CardContent className="p-5 flex justify-between items-center">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-lg">{offer.title}</h3>
                      <Badge variant={offer.isActive ? "default" : "secondary"}>
                        {offer.type === "PERCENTAGE" ? `${offer.discountValue}% OFF` : `₹${offer.discountValue} OFF`}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Valid: {new Date(offer.startDate).toLocaleDateString()} to {new Date(offer.endDate).toLocaleDateString()}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 shrink-0" onClick={() => deleteOffer(offer.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
