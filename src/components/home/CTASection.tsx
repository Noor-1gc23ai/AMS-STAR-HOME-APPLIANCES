"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Wrench, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function CTASection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto rounded-3xl border border-white/20 dark:border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 p-7 sm:p-12 lg:p-16 text-center shadow-2xl relative overflow-hidden text-white"
        >
          {/* Ambient Glowing Radial Halos inside CTA card */}
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-blue-600/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-indigo-600/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.15),transparent)] pointer-events-none" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400/30 bg-blue-500/10 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>Bengaluru&apos;s #1 Appliance Desk</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-heading mb-6 leading-tight text-balance">
            Need your appliance repaired today?
          </h2>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 text-pretty">
            Book a certified technician in minutes. Transparent pricing, 90-day service warranty, and same-day response across Bengaluru.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <Link href="/book" className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="xl"
                className="w-full sm:w-auto shadow-2xl shadow-blue-600/50 group"
              >
                <Wrench className="w-5 h-5 mr-2" />
                Book a Repair Now
                <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>

            <Link href="/services" className="w-full sm:w-auto">
              <Button
                variant="glass"
                size="xl"
                className="w-full sm:w-auto text-white border-white/20 hover:bg-white/15"
              >
                View Repair Rates
              </Button>
            </Link>
          </div>

          {/* Bottom Trust Icons */}
          <div className="mt-10 sm:mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs font-medium text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>90-Day Warranty</span>
            </div>
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-blue-400" />
              <span>Certified Mechanics</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Upfront Pricing</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}