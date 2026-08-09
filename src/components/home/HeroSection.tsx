"use client";

import { HeroContent } from "./HeroContent";
import { HeroApplianceShowcase } from "./HeroApplianceShowcase";
import { HeroStatsStrip } from "./HeroStatsStrip";
import { HeroStatusCard } from "./HeroStatusCard";

export function HeroSection() {
  return (
    <section className="relative min-h-[auto] sm:min-h-[92vh] w-full overflow-hidden bg-background pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 lg:pb-24">
      {/* Animated Ambient Mesh Gradient Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 hidden sm:block w-[600px] h-[600px] rounded-full bg-gradient-to-br from-blue-600/15 via-indigo-600/10 to-transparent blur-3xl animate-mesh-float" />
        <div
          className="absolute top-1/3 -right-40 hidden sm:block w-[700px] h-[700px] rounded-full bg-gradient-to-tl from-indigo-500/15 via-blue-500/10 to-transparent blur-3xl animate-mesh-float"
          style={{ animationDelay: "-7s" }}
        />
        <div
          className="absolute -bottom-40 left-1/4 hidden sm:block w-[500px] h-[500px] rounded-full bg-gradient-to-t from-blue-400/10 via-cyan-500/5 to-transparent blur-3xl animate-mesh-float"
          style={{ animationDelay: "-14s" }}
        />
        {/* Subtle grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetrical Grid Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Left Column: Hero Editorial Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <HeroContent />
          </div>

          {/* Right Column: Premium Appliance Showcase & Live Status */}
          <div className="lg:col-span-5 flex flex-col items-center gap-6 sm:gap-8">
            <HeroApplianceShowcase />
            <div className="hidden lg:block w-full">
              <HeroStatusCard />
            </div>
          </div>
        </div>

        {/* Bottom Trust Indicators & Stats Strip */}
        <HeroStatsStrip />
      </div>
    </section>
  );
}
