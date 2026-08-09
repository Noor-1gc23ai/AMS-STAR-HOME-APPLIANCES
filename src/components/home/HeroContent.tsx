"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Clock, Banknote, Wrench } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { HeroStatusCard } from "./HeroStatusCard";

export function HeroContent() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6 max-w-2xl text-left"
    >
      {/* Top Status Pill */}
      <motion.div variants={itemVariants} className="inline-flex items-center self-start">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-500/30 bg-blue-500/10 dark:bg-blue-950/40 backdrop-blur-xl px-4 py-2 text-xs font-semibold text-blue-600 dark:text-blue-400 shadow-xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>Same-Day Repair Dispatch Active in Bengaluru</span>
        </div>
      </motion.div>

      {/* Main Headline */}
      <motion.h1
        variants={itemVariants}
        className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-foreground font-heading text-balance"
      >
        Fast, reliable repair for the{" "}
        <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 bg-clip-text text-transparent">
          heart of your home.
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        variants={itemVariants}
        className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl text-pretty"
      >
        Bengaluru&apos;s trusted repair experts for refrigerators, washing machines,
        and microwaves. Certified technicians at your doorstep in under 60 minutes.
      </motion.p>

      {/* CTAs */}
      <motion.div
        variants={itemVariants}
        className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
      >
        <Link href="/book" className="w-full sm:w-auto">
          <Button
            variant="primary"
            size="xl"
            className="w-full sm:w-auto shadow-xl shadow-blue-600/25 group"
          >
            <Wrench className="w-5 h-5 mr-2" />
            Book a Repair
            <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </Link>

        <Link href="/shop" className="w-full sm:w-auto">
          <Button
            variant="outline"
            size="xl"
            className="w-full sm:w-auto border-border/80"
          >
            Shop Appliances
          </Button>
        </Link>
      </motion.div>

      {/* Trust Control Strip */}
      <motion.div
        variants={itemVariants}
        className="mt-4 inline-flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-border/60 bg-secondary/30 dark:bg-slate-900/40 backdrop-blur-xl px-5 py-3.5 text-xs sm:text-sm font-medium text-foreground/80"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <span>90-Day Warranty</span>
        </div>
        <div className="h-4 w-px bg-border/60 hidden sm:block" />
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          <span>Same-Day Service</span>
        </div>
        <div className="h-4 w-px bg-border/60 hidden sm:block" />
        <div className="flex items-center gap-2">
          <Banknote className="w-4 h-4 text-primary" />
          <span>Transparent Pricing</span>
        </div>
      </motion.div>

      {/* Floating Status Card widget for tablet/desktop */}
      <motion.div variants={itemVariants} className="pt-2 block lg:hidden">
        <HeroStatusCard />
      </motion.div>
    </motion.div>
  );
}

