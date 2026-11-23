"use client";

import { useEffect, useState } from "react";
import { useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";

const FINE = "(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)";
const HALF = 320;

/**
 * Cursor glow (§5.0): pointer position → spring (stiffness 120, damping 20,
 * mass 0.6) → translate3d. Fades in on first move; boosts (scale 1.4, more
 * opacity) inside [data-glow-boost] regions. Inactive for touch / coarse
 * pointers and reduced motion.
 */
export function useCursorGlow(): {
  enabled: boolean;
  x: MotionValue<number>;
  y: MotionValue<number>;
  state: "idle" | "on" | "boost";
} {
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const sx = useSpring(mx, { stiffness: 120, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 120, damping: 20, mass: 0.6 });
  const x = useTransform(sx, (v) => v - HALF);
  const y = useTransform(sy, (v) => v - HALF);
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<"idle" | "on" | "boost">("idle");

  useEffect(() => {
    const mq = window.matchMedia(FINE);
    let first = true;
    let current: "idle" | "on" | "boost" = "idle";
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (first) {
        // jump there without springing across the screen
        mx.jump(e.clientX);
        my.jump(e.clientY);
        sx.jump(e.clientX);
        sy.jump(e.clientY);
        first = false;
      } else {
        mx.set(e.clientX);
        my.set(e.clientY);
      }
      const boost = !!(e.target as Element | null)?.closest?.("[data-glow-boost]");
      const next = boost ? "boost" : "on";
      if (next !== current) {
        current = next;
        setState(next);
      }
    };
    const onLeave = () => {
      current = "idle";
      first = true;
      setState("idle");
    };
    const sync = () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      setEnabled(mq.matches);
      if (mq.matches) {
        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
      } else {
        current = "idle";
        setState("idle");
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [mx, my, sx, sy]);

  return { enabled, x, y, state };
}
