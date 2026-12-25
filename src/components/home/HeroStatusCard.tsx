"use client";

import { useEffect, useRef, useState } from "react";
import { Wrench, CheckCircle2 } from "lucide-react";
import { useIsDesktop } from "@/hooks/use-media-query";

const SEQUENCE = [
  {
    label: "Ticket #AMS-4821",
    detail: "Technician assigned",
    icon: Wrench,
    sub: "Rangappa N. · Refrigerator specialist",
  },
  {
    label: "Ticket #AMS-4821",
    detail: "On the way",
    icon: Wrench,
    sub: "ETA 12 min · 2.1 km away",
  },
  {
    label: "Ticket #AMS-4821",
    detail: "Repair completed",
    icon: CheckCircle2,
    sub: "90-day warranty applied",
  },
] as const;

export function HeroStatusCard() {
  const isDesktop = useIsDesktop();
  const [step, setStep] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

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

    setTilt({
      x: py * -6,
      y: px * 8,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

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
      className="w-full max-w-sm lg:max-w-none rounded-2xl border border-border/70 bg-card/90 dark:bg-slate-900/80 backdrop-blur-xl shadow-lg shadow-slate-900/5 dark:shadow-black/30 p-4 sm:p-5"
    >
      <div className="flex items-center gap-2 text-foreground text-xs font-semibold uppercase tracking-wider">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span>Live dispatch</span>
      </div>

      <div className="mt-3 flex items-start gap-3">
        <div className="shrink-0 w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center">
          <Icon className="w-[1.125rem] h-[1.125rem]" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-foreground text-sm font-semibold font-heading truncate">
            {current.detail}
          </p>

          <p className="text-muted-foreground text-xs truncate">
            {current.sub}
          </p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-[0.7rem] text-muted-foreground">
        <span>{current.label}</span>

        <div className="flex gap-1">
          {SEQUENCE.map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === step
                  ? "w-4 bg-primary"
                  : "w-1 bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
