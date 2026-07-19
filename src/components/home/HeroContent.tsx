"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Clock, Banknote } from "lucide-react";

export function HeroContent() {
  return (
    <div className="max-w-3xl mx-auto text-center space-y-7">

      <h1 className="text-[2.75rem] sm:text-6xl lg:text-[3.75rem] font-semibold tracking-[-0.02em] leading-[1.05] text-foreground font-heading text-balance">
        Fast, reliable repair for the heart of your home.
      </h1>

<p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
        Bengaluru&apos;s trusted repair experts for refrigerators, washing machines,
        and microwaves. Book a certified mechanic in minutes with same-day
        service available across the city.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">

        <Link href="/book">
          <Button
            size="lg"
            className="w-full sm:w-auto h-14 px-8 rounded-full text-base font-medium shadow-lg shadow-primary/20"
          >
            Book a Repair
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>

        <Link href="/shop">
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto h-14 px-8 rounded-full border-border/60 bg-background hover:border-primary/40"
          >
            Shop Appliances
          </Button>
        </Link>

      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 pt-7 text-sm font-medium text-muted-foreground">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-primary/80" />
          <span>90-Day Warranty</span>
        </div>

        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary/80" />
          <span>Same-Day Service</span>
        </div>

        <div className="flex items-center gap-2">
          <Banknote className="w-4 h-4 text-primary/80" />
          <span>Transparent Pricing</span>
        </div>

      </div>

    </div>
  );
}