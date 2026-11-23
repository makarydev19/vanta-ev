"use client";

import { useEffect } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";

type Props = {
  value: number;
  format: (n: number) => string;
  className?: string;
};

/**
 * Spring-animated number (§5.6): useSpring(value, { stiffness: 90,
 * damping: 20 }) → useTransform → formatted text. SSR renders the formatted
 * value; reduced motion jumps straight to it. [data-animated-number] keeps
 * the raw value in data-value.
 */
export function AnimatedNumber({ value, format, className = "" }: Props) {
  const reduce = useReducedMotion();
  const spring = useSpring(value, { stiffness: 90, damping: 20 });
  const text = useTransform(spring, (v) => format(Math.round(v)));

  useEffect(() => {
    if (reduce) spring.jump(value);
    else spring.set(value);
  }, [value, reduce, spring]);

  return (
    <motion.span className={`tabular ${className}`} data-animated-number="" data-value={value}>
      {text}
    </motion.span>
  );
}
