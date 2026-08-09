"use client";

import {
  ShieldCheck,
  Wrench,
  Clock3,
  BadgeCheck,
  Home,
  IndianRupee,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

const features = [
  {
    icon: ShieldCheck,
    title: "90-Day Service Warranty",
    description:
      "Every eligible repair is backed by our full 90-day warranty for complete peace of mind.",
  },
  {
    icon: Wrench,
    title: "Certified Technicians",
    description:
      "Skilled, background-verified experts trained across all major global appliance brands.",
  },
  {
    icon: Clock3,
    title: "Same-Day Service",
    description:
      "Rapid scheduling with doorstep arrival under 60 minutes across Bengaluru.",
  },
  {
    icon: BadgeCheck,
    title: "Genuine Spare Parts",
    description:
      "We source authentic OEM replacement parts to ensure maximum appliance longevity.",
  },
  {
    icon: Home,
    title: "Doorstep Repairs",
    description:
      "Over 95% of repairs are completed directly at your home on the very first visit.",
  },
  {
    icon: IndianRupee,
    title: "Upfront Transparent Pricing",
    description:
      "Get a clear itemized quote before any work begins. Absolutely zero hidden fees.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>The AMS Star Standard</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-foreground">
            Why Choose AMS Star?
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Professional appliance repairs backed by precision engineering, transparent pricing, and customer-first service.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <Card
                  variant="interactive"
                  className="group h-full p-8 transition-all duration-300 border-border/60 hover:border-primary/40 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-md group-hover:shadow-primary/30">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="mb-3 text-xl font-bold font-heading text-foreground">
                    {feature.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}