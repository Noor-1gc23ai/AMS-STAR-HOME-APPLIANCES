"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Calendar, UserCheck, Wrench, ShieldCheck, Sparkles } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Calendar,
    title: "Book Service Online",
    description: "Select your appliance, describe the symptoms, and pick a convenient same-day or future time slot.",
  },
  {
    number: "02",
    icon: UserCheck,
    title: "Certified Tech Arrival",
    description: "A background-verified technician arrives at your doorstep in under 60 minutes equipped with diagnostic tools.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Diagnosis & Repair",
    description: "We inspect your appliance, provide an upfront itemized quote, and repair it using genuine OEM spare parts.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "90-Day Warranty Applied",
    description: "Your repair is thoroughly safety-tested and backed by our full 90-day parts and labor service guarantee.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 bg-secondary/20 relative overflow-hidden">
      {/* Ambient Lighting Halos */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Simple 4-Step Process</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-foreground">
            How AMS Star Works
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Fast, transparent, and hassle-free appliance repair engineered for modern Bengaluru homes.
          </p>
        </div>

        {/* Step-by-Step Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
          {STEPS.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative"
              >
                <Card
                  variant="glass"
                  className="group h-full p-6 sm:p-7 relative overflow-hidden transition-all duration-300 hover:border-primary/40 hover:-translate-y-1.5 hover:shadow-2xl"
                >
                  {/* Top Specular Line Accent */}
                  <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Step Number & Icon Row */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-2xl bg-primary/10 text-primary border border-primary/20 transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-extrabold font-heading text-foreground/20 group-hover:text-primary/40 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mb-3 text-xl font-bold font-heading text-foreground group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {step.description}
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