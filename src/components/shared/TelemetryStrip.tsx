import type { TelemetryItem } from "@/types/content";
import { formatNumber } from "@/lib/format";

/**
 * Decorative live telemetry (§3.5). aria-hidden per spec.
 * Hooks: [data-telemetry], [data-telemetry-value] (data-value/data-decimals).
 */
export function TelemetryStrip({ items }: { items: TelemetryItem[] }) {
  return (
    <div aria-hidden="true" data-telemetry="" className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
      {items.map((it, i) => (
        <div
          key={it.label}
          className={`flex items-baseline justify-between gap-3 border-line px-0 py-5 lg:px-6 ${
            i % 2 === 1 ? "border-l pl-4" : "pr-4"
          } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""} ${i === 0 ? "lg:pl-0" : ""}`}
        >
          <span className="mono text-mute">{it.label}</span>
          <span className="mono text-[0.9375rem] text-white tabular">
            <span data-telemetry-value="" data-value={it.value} data-decimals={it.decimals ?? 0}>
              {it.display ?? formatNumber(it.value, it.decimals ?? 0)}
            </span>
            {it.unit}
          </span>
        </div>
      ))}
    </div>
  );
}
