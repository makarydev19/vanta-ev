import { pt } from "./geometry";
import { Wheel } from "./Wheel";

const FLOWS = [20, 110, 200, 290];

function flowPath(a: number) {
  const p = (r: number, d: number) => {
    const [x, y] = pt(r, d).split(" ").map(Number);
    return `${+(400 + x).toFixed(2)} ${+(300 + y).toFixed(2)}`;
  };
  return `M ${p(70, a)} Q ${p(190, a + 22)} ${p(290, a + 52)}`;
}

/**
 * Large turbine wheel with airflow arrows (§4.4).
 * Hooks: data-visual-inner (parallax), data-spokes (inside Wheel; rotation),
 * data-wheel-flow (dash loop).
 */
export function WheelVisual({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 800 600" className="block h-full w-full" role="img" aria-labelledby="vis-wheel-title">
      <title id="vis-wheel-title">{title}</title>
      <defs>
        <marker id="flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9" fill="none" stroke="var(--c-cyan)" strokeWidth="1.5" />
        </marker>
      </defs>
      <g data-visual-inner="">
        <Wheel cx={400} cy={300} r={220} variant="forged" />
        <g fill="none" stroke="var(--c-cyan)" strokeWidth="1.5" opacity="0.8" strokeLinecap="round">
          {FLOWS.map((a) => (
            <path key={a} data-wheel-flow="" d={flowPath(a)} strokeDasharray="10 8" markerEnd="url(#flow-arrow)" />
          ))}
        </g>
      </g>
    </svg>
  );
}
