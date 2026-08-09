"use client";

import { Card } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const BRANDS = [
  { name: "LG", highlight: "Certified Repair" },
  { name: "Samsung", highlight: "Digital Inverter" },
  { name: "Whirlpool", highlight: "Genuine Spares" },
  { name: "Bosch", highlight: "German Tech" },
  { name: "IFB", highlight: "Washing Specialists" },
  { name: "Haier", highlight: "Cooling Care" },
  { name: "Godrej", highlight: "Home Expert" },
  { name: "Panasonic", highlight: "Precision Care" },
];

export function BrandsSection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Universal Brand Expertise</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-foreground">
            Brands We Serviced
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Our certified mechanics use genuine spare parts to repair all major appliance brands.
          </p>
        </div>

        {/* Brand Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {BRANDS.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <Card
                variant="interactive"
                className="group p-6 text-center border-border/60 transition-all duration-300 hover:border-primary/40 hover:shadow-xl"
              >
                <h3 className="text-xl sm:text-2xl font-extrabold font-heading text-foreground group-hover:text-primary transition-colors">
                  {brand.name}
                </h3>
                <span className="text-[11px] font-medium text-muted-foreground mt-1 block group-hover:text-foreground/80 transition-colors">
                  {brand.highlight}
                </span>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}