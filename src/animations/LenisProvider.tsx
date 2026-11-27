"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, MQ, ScrollTrigger } from "./gsap";

/**
 * Lenis smooth scroll (§5.0) driven by the GSAP ticker so ScrollTrigger and
 * Lenis share one clock. Disabled under prefers-reduced-motion (native scroll), and on touch-first
 * devices: without `syncTouch` Lenis never smoothed touch there, it only added non-passive window
 * touch listeners (every touch scroll waited on the main thread) and an <html> class rewrite (full
 * style recalc) at each scroll start / stop.
 * Also owns in-page anchor navigation (`a[href^="#"]`) so every link eases
 * with Lenis instead of jumping.
 */

let instance: Lenis | null = null;
const LenisContext = createContext<Lenis | null>(null);

export const getLenis = () => instance;
export const useLenis = () => useContext(LenisContext);

/**
 * Header clearance: Lenis already honours the global `[id] { scroll-margin-top: 72px }`,
 * so no extra offset is added here (adding -72 doubled the gap).
 */
function headerOffset() {
  return 0;
}

/** Scroll to an element / y with Lenis when active, native otherwise. */
export function scrollToTarget(target: HTMLElement | number, opts: { duration?: number; offset?: number } = {}) {
  const lenis = instance;
  const isTop = typeof target === "number" || target.id === "top";
  const offset = isTop ? 0 : (opts.offset ?? headerOffset());
  if (lenis) {
    lenis.scrollTo(isTop && typeof target !== "number" ? 0 : target, {
      offset,
      duration: opts.duration ?? 1.6,
      force: true,
    });
    return;
  }
  const y =
    typeof target === "number"
      ? target
      : isTop
        ? 0
        : target.getBoundingClientRect().top + window.scrollY + offset - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
  // No Lenis: touch devices get a native eased scroll, reduced motion jumps
  window.scrollTo({ top: y, behavior: window.matchMedia(MQ.reduce).matches ? "auto" : "smooth" });
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  // Smooth scroll — only when motion is allowed
  useEffect(() => {
    const mq = window.matchMedia(MQ.reduce);
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;
    let raf: ((time: number) => void) | null = null;

    const start = () => {
      if (instance) return;
      const l = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      l.on("scroll", ScrollTrigger.update);
      raf = (time: number) => l.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      instance = l;
      setLenis(l);
    };
    const stop = () => {
      if (raf) gsap.ticker.remove(raf);
      raf = null;
      instance?.destroy();
      instance = null;
      setLenis(null);
    };
    const onChange = () => (mq.matches ? stop() : start());

    onChange();
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  // In-page anchors → eased scroll (also works without Lenis, natively)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute("href") ?? "";
      if (hash.length < 2) return;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      const backToTop = a.hasAttribute("data-back-to-top");
      scrollToTarget(backToTop ? 0 : target, { duration: backToTop ? 2 : 1.6 });
      // Keep keyboard / screen-reader focus in sync with the destination
      if (target.id === "main" || target.tabIndex >= 0 || target.hasAttribute("tabindex")) {
        target.focus({ preventScroll: true });
      }
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
