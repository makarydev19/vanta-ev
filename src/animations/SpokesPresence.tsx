"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { springSoft } from "./motion";

/**
 * Configurator wheel swap (§5.6): the outgoing spoke set spins out
 * (rotate 0 → 90, fade) and the new one spins in (-90 → 0, springSoft),
 * pivoting on the hub (fill-box centre — the spokes group carries an r66
 * circle so its box is centred on the wheel).
 */
export function SpokesPresence({ variant, children }: { variant: string; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      <motion.g
        key={variant}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1, transition: { ...springSoft, opacity: { duration: 0.3 } } }}
        exit={{ rotate: 90, opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
      >
        {children}
      </motion.g>
    </AnimatePresence>
  );
}
