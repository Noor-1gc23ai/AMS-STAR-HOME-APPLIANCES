"use client";

import {
  ShieldCheck,
  Wrench,
  Clock3,
  BadgeCheck,
  Home,
  IndianRupee,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "90-Day Service Warranty",
    description:
      "Every eligible repair is backed by our service warranty for extra peace of mind.",
  },
  {
    icon: Wrench,
    title: "Experienced Technicians",
    description:
      "Skilled professionals trained to repair all major appliance brands.",
  },
  {
    icon: Clock3,
    title: "Same-Day Service",
    description:
      "Quick scheduling with fast response across Bengaluru whenever possible.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Spare Parts",
    description:
      "We use reliable replacement parts to help extend the life of your appliance.",
  },
  {
    icon: Home,
    title: "Doorstep Repairs",
    description:
      "Most repairs are completed conveniently at your home without unnecessary delays.",
  },
  {
    icon: IndianRupee,
    title: "Transparent Pricing",
    description:
      "Know the repair estimate before work begins. No hidden surprises.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">

        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight font-heading">
            Why Choose AMS Star?
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            Professional appliance repairs backed by quality workmanship,
            transparent pricing, and customer-first service.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-border/60 bg-card p-8 transition-colors hover:border-primary/40"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mb-3 text-xl font-semibold font-heading">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}