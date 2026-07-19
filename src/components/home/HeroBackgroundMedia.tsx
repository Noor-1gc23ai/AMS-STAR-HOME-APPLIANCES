"use client";

import { useEffect, useRef, useState } from "react";
import { useIsDesktop } from "@/hooks/use-media-query";

// ─────────────────────────────────────────────────────────────────────────────
// The hero video was being requested with preload="auto" the instant the
// component mounted — a 2.2MB file competing for bandwidth with every other
// critical resource on first load (JS bundles, fonts, CSS), which delays
// Time-to-Interactive on anything but a fast connection.
//
// Fix: always paint the lightweight poster image first (this is what becomes
// the page's Largest Contentful Paint), then swap in the video only after
// the browser is idle — and skip it entirely on Save-Data connections or
// when the visitor has "reduce motion" set.
// ─────────────────────────────────────────────────────────────────────────────

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

function isSaveData(): boolean {
  const nav = typeof navigator !== "undefined" ? (navigator as Navigator & { connection?: { saveData?: boolean } }) : undefined;
  return !!nav?.connection?.saveData;
}

export function HeroBackgroundMedia() {
  const isDesktop = useIsDesktop();
  const [videoReady, setVideoReady] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const eligibleForVideo = isDesktop && !prefersReducedMotion() && !isSaveData();

 useEffect(() => {
  if (!eligibleForVideo) return;

  let timeoutId: number | undefined;
  let idleId: number | undefined;

  if (typeof window.requestIdleCallback === "function") {
    idleId = window.requestIdleCallback(
      () => setShouldLoadVideo(true),
      { timeout: 2000 }
    );
  } else {
    timeoutId = window.setTimeout(() => {
      setShouldLoadVideo(true);
    }, 300);
  }

  return () => {
    if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
      window.cancelIdleCallback(idleId);
    }

    if (timeoutId !== undefined) {
      window.clearTimeout(timeoutId);
    }
  };
}, [eligibleForVideo]);

  return (
    <div className="relative w-full h-full">
      {/* Poster — always rendered, this is the real LCP element */}
      <picture>
        <source srcSet="/images/hero/hero-bg-fallback.webp" type="image/webp" />
        <img
          className="hero-bg-media absolute inset-0 w-full h-full object-cover"
          src="/images/hero/hero-bg-fallback.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
        />
      </picture>

      {/* Video — mounted only once idle, faded in once it can actually play */}
      {shouldLoadVideo && (
        <video
          ref={videoRef}
          className="hero-bg-media absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
          style={{ opacity: videoReady ? 1 : 0 }}
          src="/videos/hero-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
        />
      )}
    </div>
  );
}
