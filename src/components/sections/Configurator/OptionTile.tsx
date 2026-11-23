"use client";

import { motion } from "motion/react";
import type { Option } from "@/types/content";
import { springSnap } from "@/animations/motion";
import { formatOptionPrice } from "@/lib/format";

type Props = {
  option: Option;
  selected: boolean;
  layoutId: string;
  name: string;
  onChange(id: string): void;
};

/**
 * Two-line option tile (name + price), 56px tall, full width.
 * Hooks: [data-option-tile]; the 2px cyan indicator is a shared
 * motion.span (layoutId) that slides between tiles.
 */
export function OptionTile({ option, selected, layoutId, name, onChange }: Props) {
  return (
    <label
      data-option-tile={option.id}
      className={`glow-card relative flex min-h-14 cursor-pointer items-center justify-between gap-4 rounded-xs border px-4 py-2 transition-colors duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-cyan ${
        selected ? "border-line-strong bg-panel" : "border-line bg-transparent hover:border-line-strong"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={option.id}
        checked={selected}
        onChange={() => onChange(option.id)}
        className="sr-only"
      />
      {selected && (
        <motion.span
          aria-hidden="true"
          layoutId={layoutId}
          data-layout-id={layoutId}
          transition={springSnap}
          className="absolute inset-y-0 left-0 w-0.5 bg-cyan"
        />
      )}
      <span className={`text-[0.9375rem] font-medium ${selected ? "text-white" : "text-silver"}`}>{option.name}</span>
      <span className="mono shrink-0 text-mute normal-case tracking-[0.06em]">{formatOptionPrice(option.price)}</span>
    </label>
  );
}
