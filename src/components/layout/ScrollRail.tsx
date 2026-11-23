"use client";

import { useEffect, useRef } from "react";
import { useActiveSection } from "@/lib/useActiveSection";
import { pad } from "@/lib/format";

type Props = { sections: { id: string; label: string }[] };

/**
 * Right-edge progress rail (≥1024). The fill ([data-rail-fill]) is scaled by
 * page progress: a ScrollTrigger scrub when motion is allowed, a lightweight
 * scroll listener under reduced motion.
 */
export function ScrollRail({ sections }: Props) {
  const fill = useRef<HTMLSpanElement>(null);
  const active = useActiveSection(sections.map((s) => s.id));
  const index = Math.max(0, sections.findIndex((s) => s.id === active));

  // With motion allowed, GSAP scrubs the fill (src/animations/sections/chrome.ts);
  // under reduced motion this plain listener keeps the indicator accurate.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (fill.current) fill.current.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-scroll-rail=""
      className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex xl:right-8"
    >
      <span className="relative block h-[40vh] w-px bg-line">
        <span
          ref={fill}
          data-rail-fill=""
          className="absolute inset-0 origin-top bg-cyan"
          style={{ transform: "scaleY(0)" }}
        />
      </span>
      <span className="mono text-[10px] text-mute [writing-mode:vertical-rl]" data-rail-index="">
        {pad(index + 1, 2)} / {pad(sections.length, 2)}
      </span>
    </div>
  );
}
