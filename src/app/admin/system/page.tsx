"use client";

import { useState, useMemo } from "react";
import { apiFetch } from "@/lib/fetcher";
import { useApiQuery, invalidateApiCache } from "@/hooks/use-api-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  CheckCircle2,
  Database,
  RefreshCw,
  Server,
  ShieldCheck,
  TerminalSquare,
  Trash2,
  XCircle,
  Loader2,
  Tags,
  Settings,
  Cpu,
  Clock,
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";

type MaintenanceAction =
  | "health_check"
  | "seed_categories"
  | "seed_settings"
  | "cleanup_expired_resets"
  | "revalidate_stats";

interface SystemResponse {
  runtime: {
    nodeVersion: string;
    environment: string;
    platform: string;
    uptimeSeconds: number;
    memoryUsageMB: {
      rss: number;
      heapUsed: number;
      heapTotal: number;
    };
    timestamp: string;
  };
  database: {
    connected: boolean;
    latencyMs: number;
    error?: string;
    counts: Record<string, number> | null;
  };
  envChecks: Array<{
    key: string;
    group: string;
    required: boolean;
    configured: boolean;
  }>;
}

interface LogEntry {
  id: string;
  action: string;
  status: "ok" | "error";
  message: string;
  latencyMs?: number;
  timestamp: string;
}

const ACTIONS: Array<{
  id: MaintenanceAction;
  label: string;
  description: string;
  icon: typeof Activity;
  destructive?: boolean;
}> = [
  {
    id: "health_check",
    label: "DB Health Check",
    description: "Run SELECT 1 against MySQL and measure response latency.",
    icon: Activity,
  },
  {
    id: "seed_categories",
    label: "Seed Default Categories",
    description: "Upsert the 5 core categories without modifying existing rows.",
    icon: Tags,
  },
  {
    id: "seed_settings",
    label: "Seed Default Settings",
    description: "Upsert missing business settings while keeping custom values.",
    icon: Settings,
  },
  {
    id: "cleanup_expired_resets",
    label: "Clean Expired Reset Tokens",
    description: "Remove used or expired password reset tokens from the DB.",
    icon: Trash2,
  },
  {
    id: "revalidate_stats",
    label: "Refresh Record Counts",
    description: "Re-query live row counts across all core tables.",
    icon: Database,
  },
];

const COUNT_LABELS: Record<string, string> = {
  users: "Users",
  bookings: "Bookings",
  orders: "Orders",
  products: "Products",
  categories: "Categories",
  mechanics: "Mechanics",
  offers: "Offers",
  settings: "Settings",
  notifications: "Notifications",
  passwordResets: "Reset Tokens",
};

function formatUptime(seconds: number): string {
  const days = Math.floor(seconds / 86400);
  const hrs = Math.floor((seconds % 86400) / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (days > 0) return `${days}d ${hrs}h ${mins}m`;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

export default function AdminSystemPage() {
  const { data, isLoading, isValidating, refetch, error } = useApiQuery<SystemResponse>(
    "/api/admin/system",
    { staleTime: 5_000 }
  );
  const [runningAction, setRunningAction] = useState<MaintenanceAction | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const groupedEnv = useMemo(() => {
    const groups = new Map<string, SystemResponse["envChecks"]>();
    for (const item of data?.envChecks ?? []) {
      const list = groups.get(item.group) ?? [];
      list.push(item);
      groups.set(item.group, list);
    }
    return Array.from(groups.entries());
  }, [data]);

  const missingRequired = useMemo(
    () => (data?.envChecks ?? []).filter((e) => e.required && !e.configured),
    [data]
  );

  const runAction = async (action: MaintenanceAction, label: string) => {
    setRunningAction(action);
    try {
      const res = await apiFetch<{
        ok: boolean;
        message: string;
        latencyMs?: number;
        timestamp: string;
      }>("/api/admin/system", {
        method: "POST",
        body: JSON.stringify({ action }),
      });

      const entry: LogEntry = {
        id: `${Date.now()}-${Math.random()}`,
        action: label,
        status: "ok",
        message: res.message,
        latencyMs: res.latencyMs,
        timestamp: res.timestamp || new Date().toISOString(),
      };
      setLogs((prev) => [entry, ...prev].slice(0, 25));

      toast.success(res.message);

      if (action === "seed_categories") invalidateApiCache("/api/categories");
      if (action === "seed_settings") invalidateApiCache("/api/settings");
      await refetch();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Action failed.";
      const entry: LogEntry = {
        id: `${Date.now()}-${Math.random()}`,
        action: label,
        status: "error",
        message,
        timestamp: new Date().toISOString(),
      };
      setLogs((prev) => [entry, ...prev].slice(0, 25));
      toast.error(message);
    } finally {
      setRunningAction(null);
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight font-heading flex items-center gap-2.5">
            <TerminalSquare className="w-7 h-7 text-primary shrink-0" />
            <span>System Diagnostics</span>
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Safe, admin-only health checks, environment status, and maintenance tasks.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => void refetch()}
          disabled={isValidating || isLoading}
          className="gap-2 w-full sm:w-auto"
        >
          <RefreshCw className={`w-4 h-4 ${isValidating ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </Button>
      </div>

      {/* Security note */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-3.5 sm:p-4 flex items-start gap-3 text-xs sm:text-sm text-muted-foreground">
        <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <p>
          For security, only fixed allowlisted maintenance actions run here—no arbitrary shell commands or secret values are exposed.
          Public uptime monitors can ping{" "}
          <code className="px-1.5 py-0.5 rounded bg-background border text-foreground text-xs">
            /api/health
          </code>
          .
        </p>
      </div>

      {error && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="p-4 text-sm text-destructive flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error.message || "Failed to load system diagnostics."}</span>
          </CardContent>
        </Card>
      )}

      {missingRequired.length > 0 && (
        <Card className="border-amber-500/40 bg-amber-500/10">
          <CardContent className="p-4 text-sm text-amber-700 dark:text-amber-300 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Missing required environment variable(s):{" "}
              <strong>{missingRequired.map((e) => e.key).join(", ")}</strong>
            </span>
          </CardContent>
        </Card>
      )}

      {/* Overview KPI Cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-muted animate-pulse rounded-xl" />
          ))}
        </div>
      ) : data ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className={data.database.connected ? "" : "border-destructive/50 bg-destructive/5"}>
            <CardContent className="p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Database
                </span>
                <Database
                  className={`w-4 h-4 ${
                    data.database.connected ? "text-emerald-500" : "text-destructive"
                  }`}
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold">
                  {data.database.connected ? "Connected" : "Offline"}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {data.database.connected
                  ? `Latency: ${data.database.latencyMs} ms`
                  : data.database.error || "Check DATABASE_URL"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Runtime
                </span>
                <Server className="w-4 h-4 text-primary" />
              </div>
              <p className="text-xl font-bold">Node {data.runtime.nodeVersion}</p>
              <p className="text-xs text-muted-foreground capitalize">
                {data.runtime.environment} · {data.runtime.platform}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Uptime
                </span>
                <Clock className="w-4 h-4 text-primary" />
              </div>
              <p className="text-xl font-bold">{formatUptime(data.runtime.uptimeSeconds)}</p>
              <p className="text-xs text-muted-foreground">
                Checked {new Date(data.runtime.timestamp).toLocaleTimeString()}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Memory (RSS)
                </span>
                <Cpu className="w-4 h-4 text-primary" />
              </div>
              <p className="text-xl font-bold">{data.runtime.memoryUsageMB.rss} MB</p>
              <p className="text-xs text-muted-foreground">
                Heap: {data.runtime.memoryUsageMB.heapUsed} / {data.runtime.memoryUsageMB.heapTotal} MB
              </p>
            </CardContent>
          </Card>
        </div>
      ) : null}

      {/* Safe Actions + Action Console Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-6">
          <CardHeader className="p-5 sm:p-6 pb-3 border-b">
            <CardTitle className="text-lg">Maintenance Actions</CardTitle>
            <CardDescription>Click any allowlisted task to run it safely on the server.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-5 space-y-2.5">
            {ACTIONS.map((item) => {
              const Icon = item.icon;
              const isBusy = runningAction === item.id;
              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-border/60 bg-muted/20 hover:bg-muted/40 transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground leading-snug">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={runningAction !== null}
                    onClick={() => void runAction(item.id, item.label)}
                    className="shrink-0 w-full sm:w-auto"
                  >
                    {isBusy ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Running</span>
                      </>
                    ) : (
                      <span>Run</span>
                    )}
                  </Button>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Action Output Console */}
        <Card className="lg:col-span-6 flex flex-col">
          <CardHeader className="p-5 sm:p-6 pb-3 border-b flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-lg">Action Output</CardTitle>
              <CardDescription>Live execution log for this session.</CardDescription>
            </div>
            {logs.length > 0 && (
              <Button variant="ghost" size="sm" onClick={() => setLogs([])}>
                Clear
              </Button>
            )}
          </CardHeader>
          <CardContent className="p-4 sm:p-5 flex-1">
            <div className="rounded-xl bg-slate-950 text-slate-200 font-mono text-xs p-4 h-full min-h-[260px] max-h-[380px] overflow-y-auto space-y-2.5 border border-white/10">
              {logs.length === 0 ? (
                <p className="text-slate-500">
                  $ ready — run any maintenance action on the left to inspect output here.
                </p>
              ) : (
                logs.map((entry) => (
                  <div key={entry.id} className="space-y-0.5 pb-2 border-b border-white/5 last:border-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-semibold ${
                          entry.status === "ok" ? "text-emerald-400" : "text-red-400"
                        }`}
                      >
                        {entry.status === "ok" ? "[OK]" : "[ERR]"} {entry.action}
                      </span>
                      <span className="text-slate-500">
                        {new Date(entry.timestamp).toLocaleTimeString()}
                        {typeof entry.latencyMs === "number" ? ` · ${entry.latencyMs}ms` : ""}
                      </span>
                    </div>
                    <p className="text-slate-300 leading-relaxed break-words">{entry.message}</p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Record Counts */}
      {data?.database.counts && (
        <Card>
          <CardHeader className="p-5 sm:p-6 pb-3 border-b">
            <CardTitle className="text-lg">Database Record Counts</CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {Object.entries(data.database.counts).map(([key, count]) => (
                <div
                  key={key}
                  className="p-3.5 rounded-xl border border-border/60 bg-muted/20 text-center"
                >
                  <p className="text-2xl font-bold text-foreground">
                    {count.toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {COUNT_LABELS[key] || key}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Environment Variable Status */}
      {data && (
        <Card>
          <CardHeader className="p-5 sm:p-6 pb-3 border-b">
            <CardTitle className="text-lg">Environment Configuration</CardTitle>
            <CardDescription>
              Shows only whether each variable is present—values are never sent to the browser.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {groupedEnv.map(([group, items]) => (
              <div key={group} className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {group}
                </h3>
                <div className="divide-y rounded-xl border border-border/60 overflow-hidden">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-background"
                    >
                      <div className="min-w-0">
                        <code className="text-xs font-mono text-foreground break-all">
                          {item.key}
                        </code>
                        {item.required && (
                          <span className="ml-1.5 text-[10px] font-semibold uppercase text-primary">
                            Required
                          </span>
                        )}
                      </div>
                      <Badge
                        variant={item.configured ? "default" : item.required ? "destructive" : "secondary"}
                        className="shrink-0 gap-1 text-[11px]"
                      >
                        {item.configured ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <XCircle className="w-3 h-3" />
                        )}
                        <span>{item.configured ? "Set" : "Missing"}</span>
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
