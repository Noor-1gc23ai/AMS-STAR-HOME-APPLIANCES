"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 bg-primary/5">
      <div className="container mx-auto px-4">

        <div className="max-w-4xl mx-auto rounded-3xl border border-border/60 bg-background p-10 md:p-16 text-center shadow-sm">

          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight font-heading mb-6">
            Need your appliance repaired?
          </h2>

          <p className="max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed mb-10">
            Book a trusted technician in minutes. Transparent pricing,
            professional service, and support for all major appliance brands
            across Bengaluru.
          </p>

          <Link href="/book">
            <Button
              size="lg"
              className="h-14 px-8 rounded-full text-base font-medium"
            >
              Book a Repair
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>

        </div>

      </div>
    </section>
  );
}