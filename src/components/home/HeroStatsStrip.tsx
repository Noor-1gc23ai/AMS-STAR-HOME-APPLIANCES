"use client";

import { motion } from "framer-motion";
import { Wrench, Star, ShieldCheck, Clock } from "lucide-react";

const STATS = [
  {
    icon: Wrench,
    value: "15,000+",
    label: "Repairs Completed",
    description: "Across Bengaluru homes",
  },
  {
    icon: Star,
    value: "4.9 ★",
    label: "Customer Rating",
    description: "Based on 2,400+ reviews",
  },
  {
    icon: ShieldCheck,
    value: "90 Days",
    label: "Service Warranty",
    description: "100% parts & labor covered",
  },
  {
    icon: Clock,
    value: "< 60 Min",
    label: "Rapid Response",
    description: "Doorstep arrival speed",
  },
];

export function HeroStatsStrip() {
  return (
    <div className="w-full mt-12 lg:mt-16 pt-8 border-t border-border/40">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {STATS.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col gap-1.5 p-4 rounded-2xl bg-secondary/30 dark:bg-slate-900/40 border border-border/30 backdrop-blur-md hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-foreground font-heading">
                  {stat.value}
                </span>
              </div>
              <span className="text-sm font-semibold text-foreground/90 leading-snug">
                {stat.label}
              </span>
              <span className="text-xs text-muted-foreground leading-snug">
                {stat.description}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
