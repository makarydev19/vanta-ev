import { formatNumber } from "@/lib/format";

type Props = { title: string; caption: string };

const VB = { w: 800, h: 350 };
const X0 = 40;
const X1 = 760;
const BASE = 310;
const xFor = (kmh: number) => X0 + (kmh * (X1 - X0)) / 420;
const yFor = (kw: number) => BASE - (kw * (BASE - 46)) / 1470;
const pctX = (x: number) => `${((x / VB.w) * 100).toFixed(3)}%`;
const pctY = (y: number) => `${((y / VB.h) * 100).toFixed(3)}%`;

const X_TICKS = [0, 60, 120, 180, 240, 300, 360, 420];
const Y_TICKS = [500, 1000, 1500];
const CURVE = "M 40 310 C 120 200 220 70 340 48 L 600 46 C 680 46 720 60 760 84";
const AREA = `${CURVE} L 760 310 L 40 310 Z`;
const PEAK = { x: 470, y: 46 };

/**
 * Power vs speed chart (§4.5). The SVG stretches (preserveAspectRatio="none",
 * non-scaling strokes) so it can be 16:7 on desktop and 4:3 on mobile; tick
 * labels and the peak marker are HTML positioned in % so text never distorts.
 * Hooks: data-curve (pathLength=1), data-curve-area, data-curve-marker,
 * data-curve-tick (labels).
 */
export function PowerCurve({ title, caption }: Props) {
  return (
    <figure className="m-0">
      <div className="relative aspect-[4/3] w-full md:aspect-[16/7]" data-power-curve="">
        <svg
          viewBox={`0 0 ${VB.w} ${VB.h}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
          role="img"
          aria-labelledby="power-curve-title power-curve-desc"
        >
          <title id="power-curve-title">{title}</title>
          <desc id="power-curve-desc">
            Power rises to a peak of 1,470 kW at 140 km/h and holds until 300 km/h
          </desc>
          <defs>
            <linearGradient id="curve-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="rgba(92,225,255,0.18)" />
              <stop offset="1" stopColor="rgba(92,225,255,0)" />
            </linearGradient>
          </defs>
          <g stroke="#2A3038" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none">
            {Y_TICKS.map((t) => (
              <line key={t} x1={X0} x2={X1} y1={yFor(t)} y2={yFor(t)} vectorEffect="non-scaling-stroke" />
            ))}
            {X_TICKS.slice(1).map((t) => (
              <line key={t} x1={xFor(t)} x2={xFor(t)} y1={BASE} y2={30} vectorEffect="non-scaling-stroke" strokeDasharray="2 6" />
            ))}
          </g>
          <g stroke="#3A414C" strokeWidth="1" fill="none">
            <line x1={X0} x2={X1} y1={BASE} y2={BASE} vectorEffect="non-scaling-stroke" />
            <line x1={X0} x2={X0} y1={BASE} y2={30} vectorEffect="non-scaling-stroke" />
          </g>
          <path data-curve-area="" d={AREA} fill="url(#curve-area-grad)" />
          <path
            data-curve=""
            d={CURVE}
            fill="none"
            stroke="#5CE1FF"
            strokeWidth="2"
            pathLength={1}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
        </svg>

        {/* Axis labels */}
        <div aria-hidden="true" className="mono pointer-events-none absolute inset-0 text-[10px] tracking-[0.08em] text-mute md:text-[11px]">
          {X_TICKS.map((t) => (
            <span
              key={t}
              data-curve-tick=""
              className="absolute -translate-x-1/2 pt-2 tabular"
              style={{ left: pctX(xFor(t)), top: pctY(BASE) }}
            >
              {t}
            </span>
          ))}
          {Y_TICKS.map((t) => (
            <span
              key={t}
              data-curve-tick=""
              className="absolute -translate-y-full pb-1 pl-2 tabular"
              style={{ left: pctX(X0), top: pctY(yFor(t)) }}
            >
              {formatNumber(t)}
            </span>
          ))}
        </div>

        {/* Peak marker */}
        <div
          data-curve-marker=""
          aria-hidden="true"
          className="absolute"
          style={{ left: pctX(PEAK.x), top: pctY(PEAK.y) }}
        >
          <span className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_12px_2px_var(--c-cyan-glow)]" />
          <span className="mono absolute left-0 top-3 -translate-x-1/2 whitespace-nowrap text-[10px] text-cyan md:text-[11px]">
            PEAK 1,470 kW
          </span>
        </div>
      </div>
      <figcaption className="mono mt-10 text-mute">{caption}</figcaption>
    </figure>
  );
}
