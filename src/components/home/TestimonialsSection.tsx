"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Star, Quote, CheckCircle2 } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Rahul Kumar",
    location: "Indiranagar, Bengaluru",
    rating: 5,
    service: "Refrigerator Repair",
    date: "2 days ago",
    review:
      "Excellent double-door refrigerator repair service. The technician arrived within 40 minutes, diagnosed the cooling leak, replaced the gas, and provided a 90-day warranty card.",
  },
  {
    name: "Priya Sharma",
    location: "HSR Layout, Bengaluru",
    rating: 5,
    service: "Washing Machine Service",
    date: "1 week ago",
    review:
      "Very professional and transparent pricing. My front-load washer had a drum spin error that two other local shops failed to diagnose. AMS Star fixed it smoothly!",
  },
  {
    name: "Arun Reddy",
    location: "Whitefield, Bengaluru",
    rating: 5,
    service: "Microwave Oven Repair",
    date: "3 days ago",
    review:
      "Booking was simple and the technician was extremely knowledgeable. Clean work, replaced the turntable motor on the spot, and tested everything thoroughly.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Lighting Halos */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>4.9 Star Verified Customer Rating</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-foreground">
            What Our Customers Say
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Real experiences from homeowners across Bengaluru who trusted AMS Star with their repairs.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <Card
                variant="glass"
                className="group h-full p-7 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:border-primary/40 hover:-translate-y-1.5 hover:shadow-2xl"
              >
                {/* Top Specular Line Accent */}
                <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Rating Stars & Quote Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.1 * i }}
                        >
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400 drop-shadow-xs" />
                        </motion.div>
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-primary/15 group-hover:text-primary/30 transition-colors" />
                  </div>

                  {/* Review Text */}
                  <p className="text-foreground/90 text-sm leading-relaxed mb-6 italic">
                    &quot;{testimonial.review}&quot;
                  </p>
                </div>

                {/* Customer Info Footer */}
                <div className="pt-4 border-t border-border/40 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-foreground flex items-center gap-1.5">
                        <span>{testimonial.name}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-primary px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20">
                    {testimonial.service}
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}