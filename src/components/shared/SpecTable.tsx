import type { SpecRow } from "@/types/content";

/** Secondary spec rows. Hooks: [data-spec-row] (reveal), [data-spec-rule] (scaleX). */
export function SpecTable({ rows, className = "" }: { rows: SpecRow[]; className?: string }) {
  return (
    <dl className={`m-0 ${className}`} data-reveal-stagger="">
      {rows.map((r) => (
        <div key={r.label} data-spec-row="" className="relative flex items-baseline justify-between gap-4 py-5">
          <span data-spec-rule="" aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
          <dt className="mono text-mute">{r.label}</dt>
          <dd className="m-0 text-body font-medium text-white tabular">{r.value}</dd>
        </div>
      ))}
      <span aria-hidden="true" className="block h-px bg-line" />
    </dl>
  );
}
