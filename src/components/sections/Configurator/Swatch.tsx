"use client";

import { motion } from "motion/react";
import type { Paint } from "@/types/content";
import { springSnap, springSoft } from "@/animations/motion";
import { formatOptionPrice } from "@/lib/format";

type Props = {
  option: Paint;
  selected: boolean;
  layoutId: string;
  name: string;
  onChange(id: string): void;
};

/**
 * Paint swatch: native radio (visually hidden) inside a label.
 * Framer: whileHover/whileTap scale (springSoft); the selection ring is one
 * shared motion.span (layoutId="paint-ring") that glides between swatches.
 */
export function Swatch({ option, selected, layoutId, name, onChange }: Props) {
  const priceText = option.price === 0 ? "included" : `plus ${formatOptionPrice(option.price).replace("+ ", "")}`;
  return (
    <label data-swatch={option.id} className="group relative block size-11 cursor-pointer lg:size-12">
      <input
        type="radio"
        name={name}
        value={option.id}
        checked={selected}
        onChange={() => onChange(option.id)}
        className="peer sr-only"
        aria-label={`${option.name}, ${priceText}`}
      />
      <motion.span
        aria-hidden="true"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        // Motion makes whileTap targets focusable (tabindex=0); the radio is the tab stop
        tabIndex={-1}
        transition={springSoft}
        className="absolute inset-0 rounded-full border border-line-strong peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[5px] peer-focus-visible:outline-cyan"
        style={{ background: `linear-gradient(160deg, ${option.hi} 0%, ${option.base} 55%, #050608 100%)` }}
      />
      {selected && (
        <motion.span
          aria-hidden="true"
          layoutId={layoutId}
          data-layout-id={layoutId}
          transition={springSnap}
          className="pointer-events-none absolute -inset-1 rounded-full border-2 border-cyan"
        />
      )}
    </label>
  );
}
