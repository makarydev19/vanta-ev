"use client";

import { motion } from "motion/react";
import { useCursorGlow } from "@/animations/useCursorGlow";

const variants = {
  idle: { opacity: 0, scale: 1 },
  on: { opacity: 0.75, scale: 1 },
  boost: { opacity: 1, scale: 1.4 },
};

/**
 * Mouse-follow glow layer (§3.0 / §5.0). Framer Motion springs drive
 * translate3d; opacity fades in on first move and boosts inside
 * [data-glow-boost]. Hidden on touch devices via (hover: none).
 */
export function CursorGlow() {
  const { enabled, x, y, state } = useCursorGlow();
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden [@media(hover:none)]:hidden">
      {enabled && (
        <motion.div
          data-cursor-glow=""
          className="absolute left-0 top-0 size-[640px] rounded-full will-change-transform"
          style={{ x, y, background: "radial-gradient(circle, var(--c-cyan-glow) 0%, transparent 70%)" }}
          initial="idle"
          animate={state}
          variants={variants}
          transition={{ opacity: { duration: 0.6, ease: "easeOut" }, scale: { type: "spring", stiffness: 160, damping: 24 } }}
        />
      )}
    </div>
  );
}
