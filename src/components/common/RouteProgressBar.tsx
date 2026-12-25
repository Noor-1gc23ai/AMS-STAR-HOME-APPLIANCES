"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

// Instant top progress bar for route navigation.
// Includes a safety timeout so it never hangs forever if a navigation
// redirects back to the same URL or is aborted.
export function RouteProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as HTMLElement)?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank"
      ) {
        return;
      }

      const url = new URL(anchor.href, window.location.href);
      const isSameOrigin = url.origin === window.location.origin;
      const isSamePage =
        url.pathname === window.location.pathname &&
        url.search === window.location.search;
      if (!isSameOrigin || isSamePage) return;

      clearTimers();
      setVisible(true);
      setProgress(20);
      timers.current.push(setTimeout(() => setProgress(55), 120));
      timers.current.push(setTimeout(() => setProgress(80), 450));
      timers.current.push(setTimeout(() => setProgress(92), 1200));
      // Safety auto-hide so the bar never gets stuck permanently
      timers.current.push(
        setTimeout(() => {
          setProgress(100);
          setTimeout(() => {
            setVisible(false);
            setProgress(0);
          }, 180);
        }, 4500)
      );
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
      clearTimers();
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    clearTimers();
    setProgress(100);
    const hide = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 180);
    timers.current.push(hide);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] bg-transparent"
    >
      <div
        className="h-full bg-primary shadow-[0_0_8px_var(--color-primary)] transition-all duration-200 ease-out"
        style={{ width: `${progress}%`, opacity: progress === 100 ? 0 : 1 }}
      />
    </div>
  );
}
