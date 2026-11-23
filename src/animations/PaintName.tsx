"use client";

import { AnimatePresence, motion } from "motion/react";
import { easeOut } from "./motion";

const word = {
  initial: {},
  animate: { transition: { staggerChildren: 0.015, delayChildren: 0.05 } },
  exit: { transition: { staggerChildren: 0.01 } },
};
const char = {
  initial: { y: 24, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.5, ease: easeOut } },
  exit: { y: -24, opacity: 0, transition: { duration: 0.3, ease: easeOut } },
};

/**
 * Selected paint name (§5.6): AnimatePresence popLayout — the old name lifts
 * out while the new one rises in, char by char (stagger 0.015).
 */
export function PaintName({ name, className = "", ...rest }: { name: string; className?: string } & Record<`data-${string}`, string>) {
  return (
    <p className={className} aria-hidden="true" {...rest}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={name} className="inline-block whitespace-nowrap" variants={word} initial="initial" animate="animate" exit="exit">
          {Array.from(name).map((c, i) => (
            <motion.span key={i} variants={char} className="inline-block">
              {c === " " ? " " : c}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </p>
  );
}
