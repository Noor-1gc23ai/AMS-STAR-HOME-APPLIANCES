"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Maximize2, ImageIcon, X, ShieldCheck } from "lucide-react";
import Image from "next/image";

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Double-Door Refrigerator Gas Refilling",
    category: "Refrigerator",
    src: "/images/hero/hero-bg-fallback.jpg",
    description: "Multi-point pressure check and high-purity R600a gas refilling completed for Samsung Inverter refrigerator.",
  },
  {
    id: 2,
    title: "Front-Load Washer Drum Bearing Replacement",
    category: "Washing Machine",
    src: "/images/hero/hero-bg-fallback.jpg",
    description: "Complete dismantling and heavy-duty bearing & seal kit installation for IFB automatic washing machine.",
  },
  {
    id: 3,
    title: "Convection Microwave Magnetron Diagnosis",
    category: "Microwave Oven",
    src: "/images/hero/hero-bg-fallback.jpg",
    description: "High-voltage magnetron replacement and ceramic turntable motor repair for LG convection oven.",
  },
  {
    id: 4,
    title: "Split AC Foam Jet Deep Cleaning & Pressure Test",
    category: "Air Conditioner",
    src: "/images/hero/hero-bg-fallback.jpg",
    description: "Full service coil foam jet cleaning and nitrogen leak testing for Daikin 1.5 Ton Split AC.",
  },
  {
    id: 5,
    title: "Side-by-Side Refrigerator PCB Board Repair",
    category: "Refrigerator",
    src: "/images/hero/hero-bg-fallback.jpg",
    description: "Component-level micro-soldering and digital thermostat calibration for Whirlpool smart refrigerator.",
  },
  {
    id: 6,
    title: "AMS Star Certified Workshop Testing Bench",
    category: "Workshop Bench",
    src: "/images/hero/hero-bg-fallback.jpg",
    description: "Our Jayanagar workshop diagnostic bench equipped with precision testing gear and authentic spare parts inventory.",
  },
];

export function ApplianceGallerySection() {
  const [selectedImage, setSelectedImage] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  return (
    <section className="py-24 bg-secondary/20 relative overflow-hidden">
      {/* Background Lighting Halos */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Our Work Gallery</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-foreground">
            Precision Repairs in Action
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Take a look at our doorstep repairs and workshop diagnostic procedures across Bengaluru.
          </p>
        </div>

        {/* Masonry / Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Card
                variant="interactive"
                onClick={() => setSelectedImage(item)}
                className="group relative overflow-hidden cursor-pointer border-border/60 rounded-2xl h-full flex flex-col justify-between"
              >
                {/* Image Container with Zoom Effect */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                  <Image
                    src={item.src}
                    alt={item.title}
                    width={500}
                    height={375}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Scrim Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-white text-xs font-semibold">
                    {item.category}
                  </div>

                  {/* Zoom Micro CTA Button */}
                  <div className="absolute top-3 right-3 z-10 p-2 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                {/* Card Title Footer */}
                <div className="p-5">
                  <h3 className="font-bold font-heading text-foreground group-hover:text-primary transition-colors text-base line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Zoom Modal */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-3xl p-0 overflow-hidden rounded-3xl border-border/60 bg-background/95 backdrop-blur-2xl">
            {selectedImage && (
              <div className="flex flex-col">
                <div className="relative aspect-[16/10] w-full bg-slate-950">
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.title}
                    width={1000}
                    height={625}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/80 text-white border border-white/20 backdrop-blur-md hover:bg-slate-900 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 sm:p-8 space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{selectedImage.category} Service</span>
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-foreground">
                    {selectedImage.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {selectedImage.description}
                  </p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

      </div>
    </section>
  );
}
