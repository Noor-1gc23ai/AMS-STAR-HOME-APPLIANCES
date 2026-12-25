import { Snowflake, Wind, Microwave as MicrowaveIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// The Services page had raw "[Refrigerator Image Placeholder]" dashed boxes —
// fine for a first draft, but it's the one thing that instantly signals
// "unfinished project" to a client. These are original, license-free SVG
// panels (no stock photos, no third-party IP) that fit the brand palette
// and read as an intentional design choice rather than a TODO.
// Swap the `photoSrc` prop in for a real product photo later without
// touching layout.
// ─────────────────────────────────────────────────────────────────────────────

interface ServiceIllustrationProps {
  icon: LucideIcon;
  label: string;
  photoSrc?: string;
}

export function ServiceIllustration({ icon: Icon, label, photoSrc }: ServiceIllustrationProps) {
  if (photoSrc) {
    return (
      <div className="flex-1 w-full aspect-square rounded-3xl overflow-hidden border border-border/50 shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photoSrc} alt={label} className="w-full h-full object-cover" />
      </div>
    );
  }

  const patternId = `grid-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div className="flex-1 w-full aspect-square rounded-3xl overflow-hidden border border-border/50 shadow-sm relative bg-gradient-to-br from-primary/10 via-primary/5 to-background">
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07]"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={patternId} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary" />
          </pattern>
        </defs>
        <rect width="200" height="200" fill={`url(#${patternId})`} />
      </svg>

      <div className="relative w-full h-full flex flex-col items-center justify-center gap-5 p-10 text-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-background/80 backdrop-blur-sm text-primary shadow-lg shadow-primary/10 ring-1 ring-primary/10">
          <Icon className="h-14 w-14" strokeWidth={1.5} />
        </div>
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}

export const ServiceIcons = { Snowflake, Wind, MicrowaveIcon };
