import { arcPath, pt } from "./geometry";
import { SpokesPresence } from "@/animations/SpokesPresence";

type Props = {
  cx: number;
  cy: number;
  /** Tyre radius; geometry is authored at r = 92 and scaled. */
  r?: number;
  variant: "forged" | "carbon";
  /** Animate spoke-set swaps (configurator) */
  animateSwap?: boolean;
};

const SPOKES = [0, 72, 144, 216, 288];

/** Turbine spoke from r18 to r66, curved 28° (quadratic bezier). */
function forgedSpoke(a: number) {
  return `M ${pt(18, a)} Q ${pt(48, a + 6)} ${pt(66, a + 28)}`;
}

/** Filled blade version for the carbon wheel. */
function carbonSpoke(a: number) {
  return `M ${pt(18, a - 7)} Q ${pt(46, a - 1)} ${pt(66, a + 22)} L ${pt(66, a + 33)} Q ${pt(46, a + 13)} ${pt(18, a + 7)} Z`;
}

/**
 * One wheel (§4.1 item 9). The spokes group has class "spokes" + [data-spokes]
 * and a transparent r66 circle so its fill-box centre is the wheel centre
 * (transform-box: fill-box; transform-origin: center → rotates about the hub).
 */
export function Wheel({ cx, cy, r = 92, variant, animateSwap = false }: Props) {
  const s = +(r / 92).toFixed(4);
  const spokes = <Spokes variant={variant} />;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`} data-wheel={variant}>
      <circle r="92" fill="#050608" stroke="#1A1D22" strokeWidth="10" />
      <circle r="70" fill="#0B0C0F" stroke="#3A414C" strokeWidth="1.5" />
      {/* brake caliper at 10 o'clock, 40° sweep */}
      <path d={arcPath(0, 0, 56, 190, 230)} fill="none" stroke="#3A414C" strokeWidth="8" />
      {animateSwap ? <SpokesPresence variant={variant}>{spokes}</SpokesPresence> : spokes}
      <circle r="14" fill="#2A3038" />
    </g>
  );
}

function Spokes({ variant }: { variant: "forged" | "carbon" }) {
  return (
      <g
        className="spokes"
        data-spokes=""
        style={{ transformBox: "fill-box", transformOrigin: "center", rotate: "var(--spin, 0deg)" }}
      >
        <circle r="66" fill="none" stroke="none" />
        {SPOKES.map((a) =>
          variant === "forged" ? (
            <path key={a} d={forgedSpoke(a)} fill="none" stroke="#8B93A0" strokeWidth="3" strokeLinecap="round" />
          ) : (
            <path key={a} d={carbonSpoke(a)} fill="#1A1D22" stroke="#5CE1FF" strokeWidth="1" strokeLinejoin="round" />
          ),
        )}
      </g>
  );
}
