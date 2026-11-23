import type { CSSProperties } from "react";
import {
  BODY_PATH,
  CAR_VIEWBOX,
  CHARACTER_LINE,
  GLASS_PATH,
  INTAKE_PATH,
  LIGHT_FRONT,
  LIGHT_REAR,
  WHEEL_CENTRES,
  WING_PATH,
} from "./geometry";
import { LightSweep } from "./LightSweep";
import { Wheel } from "./Wheel";

type Props = {
  paint?: { base: string; hi: string };
  wheel?: "forged" | "carbon";
  variant?: "hero" | "config";
  showWing?: boolean;
  className?: string;
  /** Hide from assistive tech (e.g. the mirrored reflection copy) */
  decorative?: boolean;
};

/**
 * UMBRA side profile (§4.1), nose facing right.
 * Hooks: data-car-body, data-car-rim (pathLength=1), data-car-lights,
 * data-car-wheels (.spokes / data-spokes inside), data-car-wing, data-car-lit,
 * data-sweep-bar, data-reveal-rect, data-car-underglow, data-car-shadow.
 */
export function CarSilhouette({
  paint,
  wheel = "forged",
  variant = "hero",
  showWing,
  className = "",
  decorative = false,
}: Props) {
  const id = decorative ? `car-${variant}-mirror` : `car-${variant}`;
  const wingVisible = showWing ?? variant !== "hero";
  const style = paint
    ? ({ "--paint-base": paint.base, "--paint-hi": paint.hi } as CSSProperties)
    : undefined;
  const { w, h } = CAR_VIEWBOX;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMidYMax meet"
      className={`allow-color-transition block h-auto w-full overflow-visible ${className}`}
      style={style}
      data-car={variant}
      {...(decorative
        ? { "aria-hidden": true, focusable: "false" }
        : { role: "img", "aria-labelledby": `${id}-title` })}
    >
      {!decorative && <title id={`${id}-title`}>Side profile of the VANTA UMBRA</title>}
      <defs>
        <radialGradient id={`${id}-shadow`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.9" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-paint`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--paint-hi)", transition: "stop-color 700ms var(--ease-in-out)" }} />
          <stop offset="0.45" style={{ stopColor: "var(--paint-base)", transition: "stop-color 700ms var(--ease-in-out)" }} />
          <stop offset="1" stopColor="#050608" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C3C9D2" stopOpacity="0" />
          <stop offset="0.4" stopColor="#C3C9D2" stopOpacity="0.9" />
          <stop offset="0.7" stopColor="#C3C9D2" stopOpacity="0.9" />
          <stop offset="1" stopColor="#C3C9D2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1C2128" />
          <stop offset="1" stopColor="#08090B" />
        </linearGradient>
        <filter id={`${id}-glow`} filterUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}>
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g id={`${id}-car`} data-car-group="">
        <ellipse data-car-shadow="" cx="800" cy="514" rx="700" ry="18" fill={`url(#${id}-shadow)`} />
        <path data-car-body="" d={BODY_PATH} fill={`url(#${id}-paint)`} />
        <LightSweep id={id} />
        <path
          data-car-rim=""
          d={BODY_PATH}
          fill="none"
          stroke={`url(#${id}-rim)`}
          strokeWidth="1.5"
          pathLength={1}
        />
        <path d={GLASS_PATH} fill={`url(#${id}-glass)`} stroke="#3A414C" strokeWidth="1" />
        <line x1="905" y1="163" x2="880" y2="246" stroke="#08090B" strokeWidth="6" />
        <path d={CHARACTER_LINE} fill="none" stroke="#C3C9D2" strokeWidth="1" opacity="0.35" />
        <path d={INTAKE_PATH} fill="#050608" stroke="#2A3038" strokeWidth="1" />
        <g data-car-lights="" filter={`url(#${id}-glow)`} stroke="var(--c-cyan)" strokeWidth="2.5" strokeLinecap="round">
          <path d={LIGHT_FRONT} />
          <path d={LIGHT_REAR} />
        </g>
        <rect
          data-car-underglow=""
          x="300"
          y="398"
          width="1000"
          height="3"
          fill="var(--c-cyan)"
          opacity="0.6"
          filter={`url(#${id}-glow)`}
        />
        <g data-car-wheels="">
          {WHEEL_CENTRES.map((c) => (
            <Wheel key={c.cx} cx={c.cx} cy={c.cy} variant={wheel} animateSwap={variant === "config"} />
          ))}
        </g>
        <path
          id={`${id}-wing`}
          data-car-wing=""
          data-wing=""
          d={WING_PATH}
          fill="#1A1D22"
          stroke="#3A414C"
          strokeWidth="1"
          opacity={wingVisible ? 1 : 0}
        />
      </g>
    </svg>
  );
}
