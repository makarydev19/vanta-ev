import type { CSSProperties } from "react";

/**
 * Four 16×16 L-shaped corner brackets. Each bracket has [data-corner] for the
 * "scale 0.6 → 1, opacity 0 → 1" enter animation.
 */
export function HudCorners({ inset = 0, tone = "steel" }: { inset?: number; tone?: "steel" | "cyan" }) {
  const color = tone === "cyan" ? "border-cyan" : "border-steel";
  const base = `absolute size-4 ${color}`;
  const s = { "--i": `${inset}px` } as CSSProperties;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={s} data-hud-corners="">
      <span data-corner="tl" className={`${base} left-[var(--i)] top-[var(--i)] origin-top-left border-l border-t`} />
      <span data-corner="tr" className={`${base} right-[var(--i)] top-[var(--i)] origin-top-right border-r border-t`} />
      <span data-corner="bl" className={`${base} bottom-[var(--i)] left-[var(--i)] origin-bottom-left border-b border-l`} />
      <span data-corner="br" className={`${base} bottom-[var(--i)] right-[var(--i)] origin-bottom-right border-b border-r`} />
    </div>
  );
}
