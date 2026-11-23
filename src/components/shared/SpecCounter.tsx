import { formatNumber, pad as padNum } from "@/lib/format";

type Props = {
  value: number;
  decimals?: number;
  unit: string;
  label: string;
  from?: number;
  pad?: number;
  /** "stat" = performance cell, "inline" = reserve slots */
  size?: "stat" | "inline";
  className?: string;
};

/**
 * Counter with the final value rendered server-side.
 * Hooks: [data-counter] (data-value, data-decimals, data-from, data-pad),
 * [data-counter-value] (aria-hidden animating text, overlaid on an invisible
 * copy of the final value so it never shifts), [data-counter-unit] (flashes cyan on complete via the
 * .is-settled class), [data-counter-label], [data-counter-rule].
 */
export function SpecCounter({
  value,
  decimals = 0,
  unit,
  label,
  from = 0,
  pad,
  size = "stat",
  className = "",
}: Props) {
  const text = pad ? padNum(value, pad) : formatNumber(value, decimals);
  return (
    <div
      data-counter=""
      data-value={value}
      data-decimals={decimals}
      data-from={from}
      data-pad={pad}
      className={`flex flex-col ${className}`}
    >
      <p className={`display flex flex-wrap items-baseline gap-x-2 text-white ${size === "stat" ? "text-stat" : "text-h2"}`}>
        {/* ghost copy reserves the final width so counting never shifts layout */}
        <span aria-hidden="true" className="tabular inline-grid">
          <span className="invisible col-start-1 row-start-1">{text}</span>
          <span data-counter-value="" className="col-start-1 row-start-1">
            {text}
          </span>
        </span>
        <span className="sr-only">
          {text} {unit}
        </span>
        <span
          data-counter-unit=""
          aria-hidden="true"
          className="mono text-mute normal-case transition-colors duration-[700ms] [&.is-settled]:text-cyan"
        >
          {unit}
        </span>
      </p>
      <div className={size === "stat" ? "mt-auto" : "mt-3"}>
        {size === "stat" && <span data-counter-rule="" aria-hidden="true" className="block h-px origin-left bg-line" />}
        <p data-counter-label="" className={`mono text-mute ${size === "stat" ? "pt-4" : ""}`}>
          {label}
        </p>
      </div>
    </div>
  );
}
