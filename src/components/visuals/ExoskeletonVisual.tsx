type Hex = { cx: number; cy: number; w: number; h: number };

const LOOPS: (Hex & { stroke: string; width: number })[] = [
  { cx: 400, cy: 250, w: 320, h: 120, stroke: "#3A414C", width: 1.5 },
  { cx: 400, cy: 300, w: 250, h: 94, stroke: "#8B93A0", width: 1.25 },
  { cx: 400, cy: 360, w: 180, h: 68, stroke: "var(--c-cyan)", width: 1.5 },
];

function verts({ cx, cy, w, h }: Hex): [number, number][] {
  return [
    [cx - w, cy],
    [cx - w / 2, cy - h],
    [cx + w / 2, cy - h],
    [cx + w, cy],
    [cx + w / 2, cy + h],
    [cx - w / 2, cy + h],
  ];
}

function hexPath(h: Hex) {
  const v = verts(h);
  return `M ${v.map(([x, y]) => `${x} ${y}`).join(" L ")} Z`;
}

/** Isometric battery cells (6 × 3) inside the floor loop */
const CELL = 28;
const CELLS = Array.from({ length: 18 }, (_, i) => ({ c: i % 6, r: Math.floor(i / 6) }));

/**
 * Isometric carbon tub wireframe (§4.4).
 * Hooks: data-visual-inner (parallax), data-exo-path (loops, pathLength=1,
 * draw-in), data-exo-rib, data-exo-cell.
 */
export function ExoskeletonVisual({ title }: { title: string }) {
  const [outer, mid, inner] = LOOPS.map(verts);
  const ribs: string[] = [];
  for (let i = 0; i < 6; i++) {
    ribs.push(`M ${outer[i][0]} ${outer[i][1]} L ${mid[i][0]} ${mid[i][1]}`);
    ribs.push(`M ${mid[i][0]} ${mid[i][1]} L ${inner[i][0]} ${inner[i][1]}`);
  }
  // iso grid centred on the floor loop
  const gx = 6 * CELL;
  const gy = 3 * CELL;
  const tx = 400 - ((gx - gy) / 2) * 0.866;
  const ty = 360 - ((gx + gy) / 2) * 0.5;

  return (
    <svg viewBox="0 0 800 600" className="block h-full w-full" role="img" aria-labelledby="vis-exo-title">
      <title id="vis-exo-title">{title}</title>
      <g data-visual-inner="" fill="none" strokeLinejoin="round" strokeLinecap="round">
        <g transform={`translate(${tx.toFixed(2)} ${ty.toFixed(2)}) matrix(0.866 0.5 -0.866 0.5 0 0)`}>
          {CELLS.map(({ c, r }) => (
            <rect
              key={`${c}-${r}`}
              data-exo-cell=""
              x={c * CELL + 2}
              y={r * CELL + 2}
              width={CELL - 4}
              height={CELL - 4}
              fill="rgba(92,225,255,0.06)"
              stroke="#3A414C"
              strokeWidth="1"
            />
          ))}
        </g>
        {ribs.map((d, i) => (
          <path key={i} data-exo-rib="" d={d} stroke="#2A3038" strokeWidth="1" />
        ))}
        {LOOPS.map((l, i) => (
          <path key={i} data-exo-path="" d={hexPath(l)} stroke={l.stroke} strokeWidth={l.width} pathLength={1} />
        ))}
        {[outer, mid, inner].flat().map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.5" fill="#08090B" stroke="#6B7380" strokeWidth="1" />
        ))}
      </g>
    </svg>
  );
}
