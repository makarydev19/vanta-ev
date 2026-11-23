import type { Transition } from "motion/react";

/** Framer Motion springs (§2.6) */
export const springSnap: Transition = { type: "spring", stiffness: 420, damping: 38, mass: 0.9 };
export const springSoft: Transition = { type: "spring", stiffness: 160, damping: 24 };

/** CSS --ease-out / --ease-in-out as Framer cubic-bezier arrays */
export const easeOut = [0.16, 1, 0.3, 1] as const;
export const easeInOut = [0.76, 0, 0.24, 1] as const;
