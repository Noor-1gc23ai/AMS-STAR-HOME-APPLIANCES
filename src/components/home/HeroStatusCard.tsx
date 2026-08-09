"use client";

import { useEffect, useRef, useState } from "react";
import { Wrench, CheckCircle2 } from "lucide-react";
import { useIsDesktop } from "@/hooks/use-media-query";

// ─────────────────────────────────────────────────────────────────────────────
// The hero's signature element: a glass "live dispatch" card that reads like
// a real service ticket, not a generic trust badge. It cycles through a
// short, realistic sequence (matched below) so it feels alive without being
// a distracting animation loop.
//
// The tilt-on-mouse-move effect is CSS-only (transform: perspective/rotate),
// GPU-accelerated, desktop-only, and skipped entirely for
// prefers-reduced-motion.
// ─────────────────────────────────────────────────────────────────────────────

const SEQUENCE = [
  { label: "Ticket #AMS-4821", detail: "Technician assigned", icon: Wrench, sub: "Rangappa N. · Refrigerator specialist" },
  { label: "Ticket #AMS-4821", detail: "On the way", icon: Wrench, sub: "ETA 12 min · 2.1 km away" },
  { label: "Ticket #AMS-4821", detail: "Repair completed", icon: CheckCircle2, sub: "90-day warranty applied" },
] as const;

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

export function HeroStatusCard() {
  const isDesktop = useIsDesktop();
  const [step, setStep] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = prefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setStep((s) => (s + 1) % SEQUENCE.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -6, y: px * 8 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const current = SEQUENCE[step];
  const Icon = current.icon;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 300ms ease-out",
      }}
      className="w-[15.5rem] sm:w-72 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl shadow-2xl shadow-black/30 p-4 sm:p-5"
    >
      <div className="flex items-center gap-2 text-[0.7rem] font-medium text-white/70 uppercase tracking-wide">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        Live dispatch
      </div>

      <div className="mt-3 flex items-start gap-3">
        <div className="shrink-0 w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
          <Icon className="w-[1.125rem] h-[1.125rem] text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-white text-sm font-semibold font-heading truncate">{current.detail}</p>
          <p className="text-white/60 text-xs truncate">{current.sub}</p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[0.7rem] text-white/50">
        <span>{current.label}</span>
        <div className="flex gap-1">
          {SEQUENCE.map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === step ? "w-4 bg-primary" : "w-1 bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
