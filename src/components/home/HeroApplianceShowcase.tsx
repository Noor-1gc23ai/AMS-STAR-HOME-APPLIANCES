"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ShieldCheck, Cpu, Sparkles, CheckCircle2, Activity, Volume2, VolumeX } from "lucide-react";
import { useIsDesktop } from "@/hooks/use-media-query";

export function HeroApplianceShowcase() {
  const isDesktop = useIsDesktop();
  const cardRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // 3D Mouse Motion Values for smooth perspective tilt
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [15, -15]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-15, 15]), { stiffness: 200, damping: 25 });
  const glareX = useTransform(mouseX, [0, 1], [0, 100]);
  const glareY = useTransform(mouseY, [0, 1], [0, 100]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.35) 0%, transparent 60%)`;

  useEffect(() => {
    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
    const cancelIdle = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
    if (idle) {
      const id = idle(() => setShouldLoadVideo(true), { timeout: 1500 });
      return () => cancelIdle?.(id);
    }
    const timeoutId = setTimeout(() => setShouldLoadVideo(true), 800);
    return () => clearTimeout(timeoutId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className="relative w-full max-w-md sm:max-w-xl mx-auto lg:max-w-none [perspective:1200px]">
      {/* Dynamic Ambient Glow Halos in background */}
      <div className="absolute -top-12 -left-12 hidden sm:block w-80 h-80 bg-blue-600/25 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-12 -right-12 hidden sm:block w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* 3D Tilted Glass Card Stage */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isDesktop ? rotateX : 0,
          rotateY: isDesktop ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative rounded-3xl border border-border/70 dark:border-white/10 bg-card/85 dark:bg-slate-900/70 backdrop-blur-2xl p-4 sm:p-5 lg:p-7 shadow-[0_20px_50px_rgba(15,23,42,0.16)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group cursor-pointer"
      >
        {/* Dynamic Specular Glare Effect */}
        {isDesktop && (
          <motion.div
            className="absolute inset-0 pointer-events-none z-30 opacity-0 group-hover:opacity-40 transition-opacity duration-300 hidden sm:block"
            style={{ background: glareBackground }}
          />
        )}

        {/* Top subtle cyan glare accent line */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent z-20" />

        {/* 3D Spatial Frame for Video */}
        <div
          className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-950 border border-white/15 shadow-inner"
          style={{ transform: "translateZ(20px)" }}
        >
          {/* Fallback Poster */}
          <picture>
            <source srcSet="/images/hero/hero-bg-fallback.webp" type="image/webp" />
            <img
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
              style={{ opacity: videoReady ? 0 : 1 }}
              src="/images/hero/hero-bg-fallback.jpg"
              alt="AMS Star Appliance Repair 3D Showcase"
            />
          </picture>

          {/* WebM 3D Video Stream */}
          {shouldLoadVideo && (
            <video
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
              style={{ opacity: videoReady ? 1 : 0 }}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              preload="metadata"
              onCanPlay={() => setVideoReady(true)}
            >
              <source src="/videos/hero-bg.webm" type="video/webm" />
              <source src="/videos/hero-bg.mp4" type="video/mp4" />
            </video>
          )}

          {/* Cinematic Scrim & Light Beam Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/40 via-transparent to-slate-950/40 pointer-events-none z-10" />

          {/* Floating 3D Badge 1: AI Diagnostic Engine */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            style={{ transform: "translateZ(45px)" }}
            className="absolute top-4 left-4 z-20 hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-blue-400/40 bg-slate-950/85 backdrop-blur-md text-white text-xs font-semibold shadow-2xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
            </span>
            <Cpu className="w-3.5 h-3.5 text-blue-400" />
            <span>3D Interactive Diagnostic</span>
          </motion.div>

          {/* Floating 3D Badge 2: Live Tech Active */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            style={{ transform: "translateZ(35px)" }}
            className="absolute bottom-4 right-4 z-20 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl border border-emerald-400/40 bg-slate-950/90 backdrop-blur-md text-white text-xs font-medium shadow-2xl"
          >
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Real-Time WebM 3D Stream</span>
          </motion.div>

          {/* Mute/Unmute Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMuted(!isMuted);
            }}
            style={{ transform: "translateZ(50px)" }}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/70 text-white/90 border border-white/20 backdrop-blur-md hover:bg-slate-900 transition-colors"
            title={isMuted ? "Unmute Video" : "Mute Video"}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-blue-400" />}
          </button>
        </div>

        {/* Bottom Feature Pill Grid with 3D Depth */}
        <div
          className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3"
          style={{ transform: "translateZ(30px)" }}
        >
          <div className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-secondary/70 dark:bg-white/5 border border-border/60 dark:border-white/10 text-xs font-medium text-foreground/90 text-center">
            <ShieldCheck className="w-4 h-4 text-blue-500 shrink-0" />
            <span className="truncate">90-Day Warranty</span>
          </div>
          <div className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-secondary/70 dark:bg-white/5 border border-border/60 dark:border-white/10 text-xs font-medium text-foreground/90 text-center">
            <Sparkles className="w-4 h-4 text-indigo-500 dark:text-indigo-400 shrink-0" />
            <span className="truncate">Genuine Parts</span>
          </div>
          <div className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-secondary/70 dark:bg-white/5 border border-border/60 dark:border-white/10 text-xs font-medium text-foreground/90 text-center">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />
            <span className="truncate">Same-Day ETA</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
