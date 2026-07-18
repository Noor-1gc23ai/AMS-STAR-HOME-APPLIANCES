"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface BusinessHours {
  weekdays: string;
  saturday: string;
  sunday: string;
}

const DEFAULT_HOURS: BusinessHours = {
  weekdays: "9 AM – 7 PM",
  saturday: "9 AM – 2 PM",
  sunday: "Closed",
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [hours, setHours] = useState<BusinessHours>(DEFAULT_HOURS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    apiFetch("/api/settings")
      .then((res: any) => {
        setSettings(res || {});
        try {
          setHours(res?.businessHours ? JSON.parse(res.businessHours) : DEFAULT_HOURS);
        } catch {
          setHours(DEFAULT_HOURS);
        }
      })
      .catch((err: any) => toast.error(err.message || "Failed to load settings"))
      .finally(() => setIsLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await apiFetch("/api/settings", {
        method: "PATCH",
        body: JSON.stringify({ ...settings, businessHours: JSON.stringify(hours) }),
      });
      toast.success("Settings updated");
    } catch (err: any) {
      toast.error(err.message || "Failed to update settings");
    } finally {
      setIsSaving(false);
    }
  };

  const updateSetting = (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  if (isLoading) return <div className="p-8">Loading settings...</div>;

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">System Settings</h1>
        <p className="text-muted-foreground text-sm">Manage global application configurations.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader><CardTitle>General Business Info</CardTitle></CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Business Name</label>
              <Input
                value={settings.businessName ?? ""}
                onChange={(e) => updateSetting("businessName", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Contact Email</label>
              <Input
                type="email"
                value={settings.businessEmail ?? ""}
                onChange={(e) => updateSetting("businessEmail", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Contact Phone</label>
              <Input
                value={settings.businessPhone ?? ""}
                onChange={(e) => updateSetting("businessPhone", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">WhatsApp Number</label>
              <Input
                value={settings.businessWhatsApp ?? ""}
                onChange={(e) => updateSetting("businessWhatsApp", e.target.value)}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label className="text-sm font-medium">Business Address</label>
              <Input
                value={settings.businessAddress ?? ""}
                onChange={(e) => updateSetting("businessAddress", e.target.value)}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label className="text-sm font-medium">Tagline</label>
              <Input
                value={settings.tagline ?? ""}
                onChange={(e) => updateSetting("tagline", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Service Charges (₹)</CardTitle></CardHeader>
          <CardContent className="grid sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Refrigerator Visit Charge</label>
              <Input
                type="number"
                value={settings.serviceChargeRefrigerator ?? ""}
                onChange={(e) => updateSetting("serviceChargeRefrigerator", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Washing Machine Visit Charge</label>
              <Input
                type="number"
                value={settings.serviceChargeWashingMachine ?? ""}
                onChange={(e) => updateSetting("serviceChargeWashingMachine", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Microwave Oven Visit Charge</label>
              <Input
                type="number"
                value={settings.serviceChargeMicrowaveOven ?? ""}
                onChange={(e) => updateSetting("serviceChargeMicrowaveOven", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Working Hours</CardTitle></CardHeader>
          <CardContent className="grid sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Weekdays</label>
              <Input
                value={hours.weekdays}
                onChange={(e) => setHours((prev) => ({ ...prev, weekdays: e.target.value }))}
                placeholder="9 AM – 7 PM"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Saturday</label>
              <Input
                value={hours.saturday}
                onChange={(e) => setHours((prev) => ({ ...prev, saturday: e.target.value }))}
                placeholder="9 AM – 2 PM"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Sunday</label>
              <Input
                value={hours.sunday}
                onChange={(e) => setHours((prev) => ({ ...prev, sunday: e.target.value }))}
                placeholder="Closed"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={isSaving} className="px-8 w-full sm:w-auto">
            {isSaving ? "Saving..." : "Save Settings"}
          </Button>
        </div>
      </form>
    </div>
  );
}
