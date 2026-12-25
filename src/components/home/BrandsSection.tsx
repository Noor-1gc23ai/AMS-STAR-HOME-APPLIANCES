"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const BRANDS = [
  {
    name: "LG",
    highlight: "Certified Repair",
    src: "/images/brands/lg.svg",
    width: 140,
    height: 68,
    imgClass: "h-9 sm:h-11 w-auto max-w-[85%] object-contain",
  },
  {
    name: "Samsung",
    highlight: "Digital Inverter",
    src: "/images/brands/samsung.svg",
    width: 160,
    height: 28,
    imgClass: "h-5 sm:h-6 w-auto max-w-[88%] object-contain",
  },
  {
    name: "Whirlpool",
    highlight: "Genuine Spares",
    src: "/images/brands/whirlpool.svg",
    width: 140,
    height: 76,
    imgClass: "h-10 sm:h-12 w-auto max-w-[85%] object-contain",
  },
  {
    name: "Bosch",
    highlight: "German Tech",
    src: "/images/brands/bosch.svg",
    width: 150,
    height: 38,
    imgClass: "h-6 sm:h-7 w-auto max-w-[85%] object-contain",
  },
  {
    name: "IFB",
    highlight: "Washing Specialists",
    src: "/images/brands/ifb.svg",
    width: 120,
    height: 40,
    imgClass: "h-7 sm:h-8 w-auto max-w-[75%] object-contain",
  },
  {
    name: "Haier",
    highlight: "Cooling Care",
    src: "/images/brands/haier.svg",
    width: 140,
    height: 58,
    imgClass: "h-8 sm:h-9 w-auto max-w-[85%] object-contain",
  },
  {
    name: "Godrej",
    highlight: "Home Expert",
    src: "/images/brands/godrej.webp",
    width: 160,
    height: 90,
    imgClass: "h-9 sm:h-10 w-auto max-w-[82%] object-contain",
  },
  {
    name: "Panasonic",
    highlight: "Precision Care",
    src: "/images/brands/panasonic.svg",
    width: 160,
    height: 28,
    imgClass: "h-5 sm:h-6 w-auto max-w-[88%] object-contain",
  },
];

export function BrandsSection() {
  return (
    <section className="py-20 sm:py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Universal Brand Expertise</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-foreground">
            Brands We Service
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Our certified mechanics use genuine spare parts to repair all major appliance brands.
          </p>
        </div>

        {/* Brand Logo Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-6 max-w-5xl mx-auto">
          {BRANDS.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
            >
              <Card
                variant="interactive"
                className="group p-4 sm:p-5 h-full flex flex-col items-center justify-center text-center border-border/60 transition-all duration-300 hover:border-primary/40 hover:shadow-xl bg-white dark:bg-white/95"
              >
                <div className="h-12 sm:h-14 flex items-center justify-center w-full transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={brand.src}
                    alt={`${brand.name} logo`}
                    width={brand.width}
                    height={brand.height}
                    unoptimized={brand.src.endsWith(".svg")}
                    loading="lazy"
                    className={brand.imgClass}
                  />
                </div>
                <span className="text-[11px] font-medium text-slate-500 mt-2 block group-hover:text-slate-800 transition-colors">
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
