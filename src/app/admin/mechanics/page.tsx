"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminMechanicsPage() {
  const [mechanics, setMechanics] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchMechanics = () => {
    setIsLoading(true);
    apiFetch("/api/mechanics?admin=true")
      .then((res: any) => setMechanics(res.data || res || []))
      .catch((err: any) => toast.error(err.message || "Failed to load mechanics"))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchMechanics();
  }, []);

  const filteredMechanics = mechanics.filter((m) => {
    const q = search.toLowerCase();
    return (
      m.name.toLowerCase().includes(q) ||
      m.phone.includes(search) ||
      (m.email || "").toLowerCase().includes(q)
    );
  });

  const deleteMechanic = async (id: string) => {
    if (!confirm("Are you sure you want to remove this mechanic?")) return;
    try {
      await apiFetch(`/api/mechanics/${id}`, { method: "DELETE" });
      toast.success("Mechanic removed");
      fetchMechanics();
    } catch (err: any) {
      toast.error(err.message || "Failed to remove mechanic");
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mechanics</h1>
          <p className="text-muted-foreground text-sm">Manage your service staff.</p>
        </div>
        <Link href="/admin/mechanics/new" className="w-full sm:w-auto">
          <Button className="gap-2 w-full sm:w-auto"><Plus className="w-4 h-4" /> Add Mechanic</Button>
        </Link>
      </div>

      <Card>
        <CardHeader className="border-b p-4">
          <div className="relative sm:max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search mechanics..."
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
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Contact</th>
                <th className="px-6 py-3 font-medium">Skills</th>
                <th className="px-6 py-3 font-medium">Stats</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center">Loading...</td></tr>
              ) : filteredMechanics.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">No mechanics found</td></tr>
              ) : (
                filteredMechanics.map((m) => (
                  <tr key={m.id} className="bg-background border-b hover:bg-muted/20">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary shrink-0">
                          {m.name.charAt(0)}
                        </div>
                        <div className="font-medium text-foreground">{m.name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">{m.phone}</div>
                      <div className="text-xs text-muted-foreground">{m.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {m.skills?.map((s: string) => (
                          <span key={s} className="px-2 py-0.5 bg-muted text-xs rounded-full">{s.substring(0, 3)}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs">Rating: <span className="font-medium">{m.rating}</span></div>
                      <div className="text-xs text-muted-foreground">Jobs: {m.totalJobs}</div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={m.isActive ? "default" : "secondary"}>
                        {m.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive" onClick={() => deleteMechanic(m.id)} aria-label={`Remove ${m.name}`}>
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
          ) : filteredMechanics.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">No mechanics found</div>
          ) : (
            filteredMechanics.map((m) => (
              <div key={m.id} className="flex items-center gap-3 p-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary shrink-0">
                  {m.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground truncate">{m.name}</span>
                    <Badge variant={m.isActive ? "default" : "secondary"} className="text-[11px] shrink-0">
                      {m.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{m.phone}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex flex-wrap gap-1">
                      {m.skills?.slice(0, 3).map((s: string) => (
                        <span key={s} className="px-2 py-0.5 bg-muted text-[11px] rounded-full">{s.substring(0, 3)}</span>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0">★ {m.rating} · {m.totalJobs} jobs</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 text-destructive shrink-0"
                  onClick={() => deleteMechanic(m.id)}
                  aria-label={`Remove ${m.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
