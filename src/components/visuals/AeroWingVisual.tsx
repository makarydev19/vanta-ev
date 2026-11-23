import { BODY_PATH, CHARACTER_LINE, WING_PATH } from "./geometry";

const STREAMLINES = Array.from({ length: 9 }, (_, i) => 120 + i * 40);

/**
 * Tail + blade wing in an airflow field (§4.4). Static state shows the wing
 * raised (reduced-motion state).
 * Hooks: data-visual-inner (parallax), data-flow (dash loop), data-wing
 * (rotate -8° around left end + translateY -36; its raised pose is the SVG
 * transform attribute), data-wing-struts.
 */
export function AeroWingVisual({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 800 600" className="block h-full w-full" role="img" aria-labelledby="vis-aero-title">
      <title id="vis-aero-title">{title}</title>
      <defs>
        <linearGradient id="aero-paint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A2E35" />
          <stop offset="0.45" stopColor="#0E0F12" />
          <stop offset="1" stopColor="#050608" />
        </linearGradient>
        <linearGradient id="aero-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C3C9D2" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#C3C9D2" stopOpacity="0.5" />
          <stop offset="1" stopColor="#C3C9D2" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g data-visual-inner="">
        <g aria-hidden="true">
          {STREAMLINES.map((y) => (
            <path
              key={y}
              data-flow=""
              className="hud-flow"
              d={`M 0 ${y} C 300 ${y} 420 ${y - 30} 800 ${y - 60}`}
              fill="none"
              stroke="var(--c-line-strong)"
              strokeWidth="1.5"
            />
          ))}
        </g>
        <g data-wing-struts="" stroke="#3A414C" strokeWidth="4" strokeLinecap="round">
          <line x1="296" y1="420" x2="296" y2="322" />
          <line x1="392" y1="420" x2="392" y2="306" />
        </g>
        <g transform="translate(-60 -80) scale(1.6)">
          <path d={BODY_PATH} fill="url(#aero-paint)" />
          <path d={BODY_PATH} fill="none" stroke="url(#aero-rim)" strokeWidth="1" />
          <path d={CHARACTER_LINE} fill="none" stroke="#C3C9D2" strokeWidth="0.75" opacity="0.35" />
          <path d="M 152 326 L 160 300" stroke="var(--c-cyan)" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g data-wing="" transform="translate(0 -36) rotate(-8 212 384)">
          <g transform="translate(-60 -80) scale(1.6)">
            <path d={WING_PATH} fill="#1A1D22" stroke="#8B93A0" strokeWidth="0.75" />
          </g>
        </g>
      </g>
    </svg>
  );
}
