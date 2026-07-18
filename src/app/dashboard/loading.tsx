import { Skeleton } from "@/components/ui/skeleton";

// Shown instantly while a dashboard route's JS chunk loads, replacing only
// the content area (the Navbar/Sidebar from the layout stay put) — no more
// full-screen spinner wiping out the whole page on every click.
export default function DashboardLoading() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-10 w-36 rounded-full" />
      </div>
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-40 w-full rounded-xl" />
        ))}
      </div>
    </div>
  );
}
