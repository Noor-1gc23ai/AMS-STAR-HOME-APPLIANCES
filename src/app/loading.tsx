import { Skeleton } from "@/components/ui/skeleton";

// Lightweight skeleton so route transitions never flash a jarring blank
// full-screen spinner over the entire layout.
export default function Loading() {
  return (
    <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-16 space-y-6">
      <Skeleton className="h-10 w-64 max-w-full rounded-xl" />
      <Skeleton className="h-5 w-96 max-w-full rounded-lg" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <Skeleton className="h-44 w-full rounded-2xl" />
        <Skeleton className="h-44 w-full rounded-2xl" />
        <Skeleton className="h-44 w-full rounded-2xl" />
      </div>
    </div>
  );
}
