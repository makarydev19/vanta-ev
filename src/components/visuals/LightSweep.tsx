import { BODY_PATH, CAR_VIEWBOX } from "./geometry";

/**
 * Light sweep (§4.2): a duplicate "lit" body masked by a skewed gradient bar
 * ([data-sweep-bar], x -600 → 1900) plus a reveal rect ([data-reveal-rect],
 * width 0 → 1600) that leaves the body softly lit (35%).
 *
 * Static state = final/reduced-motion state: reveal rect full width, bar parked
 * off-canvas left. The animation agent sets the initial state with gsap.set.
 */
export function LightSweep({ id }: { id: string }) {
  const { w, h } = CAR_VIEWBOX;
  return (
    <>
      <defs>
        <linearGradient id={`${id}-litPaint`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5B626D" />
          <stop offset="1" stopColor="#1A1D22" />
        </linearGradient>
        <linearGradient id={`${id}-sweepGrad`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-sweepMask`} maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}>
          <rect
            data-reveal-rect=""
            x="0"
            y="0"
            width={w}
            height={h}
            fill="#fff"
            opacity="0.35"
          />
          <g transform="skewX(-18)">
            <rect data-sweep-bar="" x="-600" y="0" width="420" height={h} fill={`url(#${id}-sweepGrad)`} />
          </g>
        </mask>
      </defs>
      <g data-car-lit="" mask={`url(#${id}-sweepMask)`}>
        <path d={BODY_PATH} fill={`url(#${id}-litPaint)`} />
      </g>
    </>
  );
}
