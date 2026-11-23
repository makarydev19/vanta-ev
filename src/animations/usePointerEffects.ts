"use client";

import { useEffect } from "react";
import { gsap } from "./gsap";

const FINE = "(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)";
const RADIUS = 80;
const MAX_PULL = 8;

/**
 * Pointer-driven micro-interactions, fine pointers only (§5.0, §5.9):
 * - `.glow-card`: sets --gx/--gy so the CSS ::before radial follows the cursor
 * - `[data-magnetic]`: buttons drift up to 8px toward the pointer within an
 *   80px radius, springing back on leave. Written to the individual CSS
 *   `translate` property so it composes with the CSS press `scale`.
 * Delegated on window, so buttons rendered later (form states) just work.
 */
export function usePointerEffects() {
  useEffect(() => {
    const mq = window.matchMedia(FINE);
    let teardown: (() => void) | null = null;

    const setup = () => {
      type Mag = { x: gsap.QuickToFunc; y: gsap.QuickToFunc; p: { x: number; y: number } };
      const mags = new Map<HTMLElement, Mag>();
      const getMag = (el: HTMLElement): Mag => {
        let m = mags.get(el);
        if (!m) {
          const p = { x: 0, y: 0 };
          const write = () => (el.style.translate = `${p.x.toFixed(2)}px ${p.y.toFixed(2)}px`);
          m = {
            p,
            x: gsap.quickTo(p, "x", { duration: 0.5, ease: "power3.out", onUpdate: write }),
            y: gsap.quickTo(p, "y", { duration: 0.5, ease: "power3.out", onUpdate: write }),
          };
          mags.set(el, m);
        }
        return m;
      };

      let raf = 0;
      let px = 0;
      let py = 0;
      let target: Element | null = null;

      const frame = () => {
        raf = 0;
        // glow cards
        const card = target?.closest?.(".glow-card") as HTMLElement | null;
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--gx", `${px - r.left}px`);
          card.style.setProperty("--gy", `${py - r.top}px`);
        }
        // magnetic buttons (visible ones only)
        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.bottom < 0 || r.top > window.innerHeight) return;
          const dx = px - Math.max(r.left, Math.min(px, r.right));
          const dy = py - Math.max(r.top, Math.min(py, r.bottom));
          const dist = Math.hypot(dx, dy);
          const m = getMag(el);
          if (dist > RADIUS) {
            if (m.p.x !== 0 || m.p.y !== 0) {
              m.x(0);
              m.y(0);
            }
            return;
          }
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const strength = 1 - dist / RADIUS;
          const nx = (px - cx) / (r.width / 2 + RADIUS);
          const ny = (py - cy) / (r.height / 2 + RADIUS);
          m.x(gsap.utils.clamp(-MAX_PULL, MAX_PULL, nx * MAX_PULL * 2 * strength));
          m.y(gsap.utils.clamp(-MAX_PULL, MAX_PULL, ny * MAX_PULL * 2 * strength));
        });
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        px = e.clientX;
        py = e.clientY;
        target = e.target as Element;
        if (!raf) raf = requestAnimationFrame(frame);
      };
      const onLeave = () => {
        mags.forEach((m) => {
          m.x(0);
          m.y(0);
        });
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        mags.forEach((_, el) => el.style.removeProperty("translate"));
        mags.clear();
      };
    };

    const sync = () => {
      teardown?.();
      teardown = mq.matches ? setup() : null;
    };
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      teardown?.();
    };
  }, []);
}
