"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Plus, Trash2, Edit } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAddresses = () => {
    setIsLoading(true);
    apiFetch("/api/addresses")
      .then((res: any) => setAddresses(res.data || res || []))
      .catch((err: any) => toast.error(err.message || "Failed to load addresses"))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const deleteAddress = async (id: string) => {
    try {
      await apiFetch(`/api/addresses/${id}`, { method: "DELETE" });
      fetchAddresses();
      toast.success("Address deleted");
    } catch (e: any) {
      toast.error("Failed to delete address");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold font-heading">My Addresses</h1>
        <Button className="gap-2"><Plus className="w-4 h-4" /> Add New</Button>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 gap-4">
          {[1,2].map(i => <div key={i} className="h-40 bg-muted animate-pulse rounded-xl" />)}
        </div>
      ) : addresses.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-4">
          {addresses.map(address => (
            <Card key={address.id} className="relative overflow-hidden group">
              {address.isDefault && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
                  DEFAULT
                </div>
              )}
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 text-muted-foreground bg-muted p-2 rounded-full">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      {address.label}
                    </h3>
                    <div className="text-sm text-muted-foreground space-y-1 mt-2">
                      <p>{address.street}</p>
                      <p>{address.area}</p>
                      <p>{address.city}, {address.state} {address.pincode}</p>
                      {address.landmark && <p>Landmark: {address.landmark}</p>}
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-2 mt-6 pt-4 border-t opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                  <Button variant="outline" size="sm"><Edit className="w-4 h-4 mr-2" /> Edit</Button>
                  <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => deleteAddress(address.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="bg-muted/30 border-dashed border-2 py-16">
          <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center text-muted-foreground shadow-sm">
              <MapPin className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">No addresses saved</h3>
              <p className="text-muted-foreground mt-1">Add an address for quicker bookings and checkouts.</p>
            </div>
            <Button className="mt-4"><Plus className="w-4 h-4 mr-2" /> Add Address</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
