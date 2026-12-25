"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Snowflake, Wind, Microwave, Tv, Wrench, ShieldCheck, Sparkles, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const SERVICES = [
  {
    id: "refrigerator",
    title: "Refrigerator Repair",
    href: "/book?type=REFRIGERATOR",
    icon: Snowflake,
    badge: "Most Requested",
    badgeVariant: "popular",
    description: "Cooling failure, gas refilling, compressor replacements, thermostat & PCB repair for single, double, and side-by-side models.",
    price: "From ₹299",
    featured: true,
    highlights: ["Same-Day Doorstep Service", "Original Compressor & Gas", "90-Day Comprehensive Warranty"],
  },
  {
    id: "washing-machine",
    title: "Washing Machine Repair",
    href: "/book?type=WASHING_MACHINE",
    icon: Wind,
    badge: "Same-Day Service",
    badgeVariant: "speed",
    description: "Drum noise, spin failures, water leakage, motor & motherboard repairs for front & top load automatics.",
    price: "From ₹299",
    featured: false,
    highlights: ["Front & Top Load Experts", "Drainage & Motor Repair"],
  },
  {
    id: "microwave",
    title: "Microwave Oven Repair",
    href: "/book?type=MICROWAVE_OVEN",
    icon: Microwave,
    badge: "Certified Techs",
    badgeVariant: "certified",
    description: "Heating issues, magnetron replacement, sparking, touchpad & turntable motor servicing for solo & convection ovens.",
    price: "From ₹249",
    featured: false,
    highlights: ["Magnetron & Fuse Repair", "Touch Panel Replacement"],
  },
  {
    id: "ac-aircare",
    title: "Air Conditioner Service",
    href: "/book?type=AIR_CONDITIONER",
    icon: Snowflake,
    badge: "Seasonal Special",
    badgeVariant: "special",
    description: "Deep jet cleaning, gas charging, PCB repair, and compressor overhaul for Split and Window AC units.",
    price: "From ₹399",
    featured: false,
    highlights: ["Foam Jet Deep Cleaning", "Gas Leak Detection"],
  },
  {
    id: "tv-audio",
    title: "TV & Home Electronics",
    href: "/book?type=TELEVISION",
    icon: Tv,
    badge: "Expert Service",
    badgeVariant: "certified",
    description: "Display panel repair, backlight replacement, power board fixing, and sound system diagnosis.",
    price: "From ₹349",
    featured: false,
    highlights: ["LED/OLED Backlight Fix", "Motherboard Repairs"],
  },
];

export function ServicesSection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
            <Wrench className="w-3.5 h-3.5" />
            <span>Expert Doorstep Repair</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-foreground">
            What needs fixing today?
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Select your appliance to view upfront repair pricing and book a certified technician in minutes.
          </p>
        </div>

        {/* Magazine-Quality Asymmetrical Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">

          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isFeatured = service.featured;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={isFeatured ? "md:col-span-2 lg:col-span-2" : "col-span-1"}
              >
                <Link href={service.href} className="block h-full">
                  <Card
                    variant="interactive"
                    className={`group h-full relative overflow-hidden border-border/60 transition-all duration-500 hover:border-primary/50 hover:shadow-2xl ${
                      isFeatured
                        ? "bg-gradient-to-br from-card via-card to-blue-50/50 dark:to-slate-900/50 p-6 sm:p-8"
                        : "p-6"
                    }`}
                  >
                    {/* Hover Soft Radial Glow Background */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    {/* Top Specular Line Accent */}
                    <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className={`flex flex-col justify-between h-full relative z-10 ${isFeatured ? "gap-6" : "gap-4"}`}>

                      {/* Card Header Row */}
                      <div>
                        <div className="flex items-start justify-between gap-4 mb-4">
                          {/* Animated Icon Box */}
                          <div className="p-3.5 sm:p-4 rounded-2xl bg-primary/10 text-primary border border-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/30">
                            <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                          </div>

                          {/* Animated Badge */}
                          {service.badge && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-primary/30 bg-primary/10 text-primary shadow-xs group-hover:border-primary/50 transition-colors">
                              <Sparkles className="w-3 h-3 text-primary animate-pulse" />
                              {service.badge}
                            </span>
                          )}
                        </div>

                        {/* Title & Price Row */}
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                          <h3 className={`font-bold font-heading text-foreground tracking-tight ${isFeatured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
                            {service.title}
                          </h3>
                          <span className="text-xs sm:text-sm font-bold text-primary px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 shrink-0">
                            {service.price}
                          </span>
                        </div>

                        {/* Description */}
                        <p className={`text-muted-foreground leading-relaxed ${isFeatured ? "text-base sm:text-lg" : "text-sm"}`}>
                          {service.description}
                        </p>

                        {/* Featured Highlights Bullets */}
                        {isFeatured && (
                          <div className="mt-4 pt-4 border-t border-border/40 grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {service.highlights.map((item) => (
                              <div key={item} className="flex items-center gap-2 text-xs font-medium text-foreground/80">
                                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Card Footer & Micro-CTA Button */}
                      <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
                          <Clock className="w-3.5 h-3.5 text-primary" />
                          <span>Same-Day Slots Available</span>
                        </div>

                        {/* Micro-CTA Button Sliding Up on Hover */}
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform duration-300">
                          <span>Book Service</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>

                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}