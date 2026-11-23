"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/** Framer Motion honours prefers-reduced-motion (transforms/layout become instant) */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
