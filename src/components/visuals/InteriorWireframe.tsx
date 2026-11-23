import { arcPath, pt } from "./geometry";

type Props = { title: string; className?: string };

const NS = { vectorEffect: "non-scaling-stroke" as const };

/** Structural wireframe paths (grey). Hook: data-wire-path (pathLength=1). */
const WIRE: { d: string; stroke: string; w?: number }[] = [
  { d: "M 120 120 C 520 60 1080 60 1480 120", stroke: "#3A414C" },
  { d: "M 120 120 L 40 620", stroke: "#3A414C" },
  { d: "M 1480 120 L 1560 620", stroke: "#3A414C" },
  { d: "M 40 620 C 400 560 1200 560 1560 620", stroke: "#3A414C" },
  { d: "M 80 700 C 420 650 1180 650 1520 700", stroke: "#3A414C" },
  { d: "M 632 470 L 968 470 Q 980 470 980 482 L 980 568 Q 980 580 968 580 L 632 580 Q 620 580 620 568 L 620 482 Q 620 470 632 470 Z", stroke: "#8B93A0" },
  {
    d: "M 560 640 Q 560 560 640 560 L 960 560 Q 1040 560 1040 640 L 1040 700 Q 1040 730 1010 730 L 900 730 L 860 690 L 740 690 L 700 730 L 590 730 Q 560 730 560 700 Z",
    stroke: "#C3C9D2",
    w: 1.5,
  },
  { d: "M 834 650 A 34 34 0 1 1 766 650 A 34 34 0 1 1 834 650 Z", stroke: "#C3C9D2", w: 1.5 },
  { d: "M 120 900 C 140 760 220 700 300 700 C 360 700 380 760 380 900", stroke: "#2A3038" },
  { d: "M 1480 900 C 1460 760 1380 700 1300 700 C 1240 700 1220 760 1220 900", stroke: "#2A3038" },
  { d: "M 720 900 L 760 720 L 840 720 L 880 900", stroke: "#3A414C" },
  { d: "M 785 760 L 815 760", stroke: "#3A414C" },
  { d: "M 782 790 L 818 790", stroke: "#3A414C" },
  { d: "M 779 820 L 821 820", stroke: "#3A414C" },
];

const SPEED_TICKS = Array.from({ length: 9 }, (_, i) => 200 + i * 22);

/**
 * Cockpit wireframe + Horizon HUD (§4.3). viewBox 1600×900; slices to fill its
 * box so a 4:3 mobile frame crops to the dash centre (x 200–1400).
 * Hooks: data-wire-path, data-hud-path (all pathLength=1), data-hud-speed
 * (speed value text), data-hud-battery, data-hud-group, data-wireframe.
 */
export function InteriorWireframe({ title, className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      role="img"
      aria-labelledby="interior-wire-title"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      data-wireframe=""
    >
      <title id="interior-wire-title">{title}</title>
      <g>
        {WIRE.map((p, i) => (
          <path key={i} data-wire-path="" d={p.d} stroke={p.stroke} strokeWidth={p.w ?? 1} pathLength={1} {...NS} />
        ))}
      </g>

      {/* HudLines — cyan animated layer */}
      <g data-hud-group="" stroke="#5CE1FF" strokeWidth="1.25" opacity="0.9">
        <path data-hud-path="" data-hud-order="0" d="M 300 300 L 1300 300" pathLength={1} {...NS} />
        {SPEED_TICKS.map((y, i) => (
          <path
            key={y}
            data-hud-path=""
            data-hud-order="1"
            d={`M 360 ${y} L ${i % 4 === 0 ? 392 : 380} ${y}`}
            pathLength={1}
            {...NS}
          />
        ))}
        <path data-hud-path="" data-hud-order="1" d="M 360 200 L 360 376" pathLength={1} {...NS} />
        <path d={arcPath(1240, 300, 60, 135, 405)} stroke="#3A414C" pathLength={1} {...NS} />
        <path
          data-hud-path=""
          data-hud-order="2"
          data-hud-battery=""
          d={arcPath(1240, 300, 60, 135, 135 + 270 * 0.87)}
          strokeWidth="2"
          pathLength={1}
          {...NS}
        />
        <path
          data-hud-path=""
          data-hud-order="3"
          d="M 700 560 C 760 440 860 360 1100 300"
          strokeDasharray="6 8"
          {...NS}
        />
        <g data-hud-order="4">
          <path data-hud-path="" d="M 1110 300 A 10 10 0 1 1 1090 300 A 10 10 0 1 1 1110 300 Z" pathLength={1} {...NS} />
          {[0, 90, 180, 270].map((a) => (
            <path
              key={a}
              data-hud-path=""
              d={`M ${addPt(1100, 300, 14, a)} L ${addPt(1100, 300, 24, a)}`}
              pathLength={1}
              {...NS}
            />
          ))}
        </g>
      </g>
      <g fill="#5CE1FF" stroke="none" fontFamily="var(--font-mono)" opacity="0.9">
        <text data-hud-speed="" x="404" y="296" fontSize="34" className="tabular">
          248
        </text>
        <text x="404" y="322" fontSize="14" letterSpacing="2" fill="#8B93A0">
          KM/H
        </text>
        <text x="1240" y="310" fontSize="28" textAnchor="middle" data-hud-soc="">
          87
        </text>
        <text x="1240" y="336" fontSize="14" textAnchor="middle" letterSpacing="2" fill="#8B93A0">
          SOC %
        </text>
      </g>
    </svg>
  );
}

function addPt(cx: number, cy: number, r: number, a: number) {
  const [x, y] = pt(r, a).split(" ").map(Number);
  return `${+(cx + x).toFixed(2)} ${+(cy + y).toFixed(2)}`;
}
