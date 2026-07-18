"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AddMechanicPage() {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    skills: ["REFRIGERATOR"],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await apiFetch("/api/mechanics", {
        method: "POST",
        body: JSON.stringify({
          ...formData,
          workingHours: {
            mon: { start: "09:00", end: "18:00", enabled: true },
            tue: { start: "09:00", end: "18:00", enabled: true },
            wed: { start: "09:00", end: "18:00", enabled: true },
            thu: { start: "09:00", end: "18:00", enabled: true },
            fri: { start: "09:00", end: "18:00", enabled: true },
            sat: { start: "09:00", end: "14:00", enabled: true },
            sun: {
  start: "09:00",
  end: "14:00",
  enabled: false,
}
          }
        })
      });
      toast.success("Mechanic registered successfully");
      router.push("/admin/mechanics");
    } catch (err: any) {
      toast.error(err.message || "Failed to register mechanic");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/admin/mechanics">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Add Mechanic</h1>
          <p className="text-muted-foreground text-sm">Register a new service technician</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name *</label>
                <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Ramesh Kumar" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number *</label>
                <Input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+91 90000 00000" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium">Email Address (Optional)</label>
                <Input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="mechanic@example.com" />
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t">
              <label className="text-sm font-medium">Appliance Skills *</label>
              <div className="flex flex-wrap gap-3">
                {["REFRIGERATOR", "WASHING_MACHINE", "MICROWAVE_OVEN"].map(skill => (
                  <label key={skill} className={`flex items-center gap-2 px-4 py-2 border rounded-full cursor-pointer transition-colors ${formData.skills.includes(skill) ? "bg-primary text-primary-foreground border-primary" : "bg-background hover:bg-muted"}`}>
                    <input 
                      type="checkbox" 
                      className="sr-only"
                      checked={formData.skills.includes(skill)}
                      onChange={() => handleSkillToggle(skill)}
                    />
                    <span className="text-sm font-medium">{skill.replace("_", " ")}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-6 flex justify-end">
              <Button type="submit" disabled={isSaving || formData.skills.length === 0} className="w-full sm:w-auto px-8">
                {isSaving ? "Registering..." : "Register Mechanic"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
