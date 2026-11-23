"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Option } from "@/types/content";
import { easeOut } from "@/animations/motion";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { formatAmount, formatOptionPrice, formatPrice } from "@/lib/format";

type Props = {
  model: string;
  base: number;
  selected: { group: string; option: Option }[];
  total: number;
  depositNote: string;
  cta: string;
  resetLabel: string;
  onReserve(): void;
  onReset(): void;
};

/**
 * Summary card. Hooks: [data-summary-option] (motion.li layout),
 * [data-total-box] (border flash on change), [data-animated-number].
 */
export function PriceSummary({ model, base, selected, total, depositNote, cta, resetLabel, onReserve, onReset }: Props) {
  const totalBox = useRef<HTMLDivElement>(null);
  const lastTotal = useRef(total);

  // Border flash line → cyan → line on every total change (colour, not motion)
  useEffect(() => {
    if (total === lastTotal.current) return;
    lastTotal.current = total;
    totalBox.current?.animate(
      [{ borderColor: "var(--c-line)" }, { borderColor: "var(--c-cyan)" }, { borderColor: "var(--c-line)" }],
      { duration: 600, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );
  }, [total]);

  return (
    <div data-price-summary="" className="border border-line bg-panel p-5 lg:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <p className="display m-0 text-h3 text-white">{model}</p>
        <p className="m-0 text-small text-mute">
          Base price <span className="text-silver tabular">{formatPrice(base)}</span>
        </p>
      </div>
      <ul className="mt-5 list-none space-y-2 p-0" aria-label="Selected options">
        <AnimatePresence mode="popLayout" initial={false}>
          {selected.map(({ group, option }) => (
            <motion.li
              key={`${group}-${option.id}`}
              layout="position"
              data-summary-option=""
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.5, ease: easeOut } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="flex items-baseline justify-between gap-4 text-small"
            >
              <span className="text-silver">
                <span className="sr-only">{group}: </span>
                {option.name}
              </span>
              <span className="mono shrink-0 text-mute normal-case tracking-[0.06em]">{formatOptionPrice(option.price)}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <div
        ref={totalBox}
        data-total-box=""
        className="mt-5 flex items-baseline justify-between gap-4 border-y border-line py-4 transition-colors duration-[600ms]"
      >
        <span className="text-body font-medium text-white">Total</span>
        {/* Michroma's "€" reads like a "0", so the symbol is set in Inter Tight */}
        <span className="display whitespace-nowrap text-h3 text-white">
          <span className="mr-[0.08em] font-body font-medium normal-case tracking-normal">€</span>
          <AnimatedNumber value={total} format={formatAmount} />
        </span>
      </div>
      <MonoLabel as="p" className="mt-4">
        {depositNote}
      </MonoLabel>
      <div className="mt-6 flex flex-col gap-3">
        <Button variant="primary" onClick={onReserve} fullWidth magnetic>
          {cta}
        </Button>
        <button
          type="button"
          onClick={onReset}
          className="link-underline mx-auto inline-flex min-h-11 items-center text-sm font-medium text-silver hover:text-white"
        >
          {resetLabel}
        </button>
      </div>
    </div>
  );
}
