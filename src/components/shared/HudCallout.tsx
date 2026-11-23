import type { CalloutLetter } from "@/types/content";

type Props = {
  letter: CalloutLetter;
  title: string;
  body: string;
  anchor: { x: number; y: number };
  side: "left" | "right";
  vertical?: "up" | "down";
  variant?: "anchored" | "list";
};

const DIAG = 32;
const TEXT_W = 208;

/**
 * Interior callout. "anchored" (desktop): absolutely positioned at the anchor
 * (% of the wireframe), elbow leader (45° then horizontal) ending in a 6px
 * cyan dot; text sits on the horizontal segment. "list" (mobile): numbered row.
 * Hooks: [data-callout=letter], [data-callout-leader] (scaleX from anchor),
 * [data-callout-dot] (scale), [data-callout-text] (fade/rise).
 */
export function HudCallout({ letter, title, body, anchor, side, vertical = "up", variant = "anchored" }: Props) {
  if (variant === "list") {
    return (
      <li data-callout={letter} data-callout-variant="list" className="flex gap-4 border-t border-line py-5">
        <span
          aria-hidden="true"
          className="mono grid size-7 shrink-0 place-items-center rounded-full border border-cyan text-cyan"
        >
          {letter}
        </span>
        <div>
          <h3 className="mono text-white">
            <span className="sr-only">{letter} — </span>
            {title}
          </h3>
          <p className="mt-2 text-small text-silver">{body}</p>
        </div>
      </li>
    );
  }

  const left = side === "left";
  const down = vertical === "down";
  const w = DIAG + TEXT_W;
  // Anchor end of the leader: bottom of the SVG when the text sits above, top when below
  const ay = down ? 0 : DIAG;
  const hy = down ? DIAG : 0;
  return (
    <li
      data-callout={letter}
      className="absolute size-0"
      style={{ left: `${anchor.x}%`, top: `${anchor.y}%` }}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        data-callout-leader=""
        width={w}
        height={DIAG}
        viewBox={`0 0 ${w} ${DIAG}`}
        className={`absolute ${down ? "top-0" : "bottom-0"} overflow-visible ${left ? "right-0 origin-right" : "left-0 origin-left"}`}
      >
        <path
          d={left ? `M ${w} ${ay} L ${TEXT_W} ${hy} L 0 ${hy}` : `M 0 ${ay} L ${DIAG} ${hy} L ${w} ${hy}`}
          fill="none"
          stroke="var(--c-cyan)"
          strokeWidth="1"
          opacity="0.7"
        />
      </svg>
      <span
        aria-hidden="true"
        data-callout-dot=""
        className="absolute left-0 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_10px_2px_var(--c-cyan-glow)]"
      />
      <div
        data-callout-text=""
        className={`absolute ${down ? "mt-2" : "mb-2"} bg-void/80 px-3 py-2 backdrop-blur-[2px]`}
        style={{
          width: TEXT_W,
          ...(down ? { top: DIAG } : { bottom: DIAG }),
          ...(left ? { right: DIAG } : { left: DIAG }),
        }}
      >
        <h3 className="mono text-cyan">
          {letter} — {title}
        </h3>
        <p className="mt-2 text-small leading-[1.45] text-silver">{body}</p>
      </div>
    </li>
  );
}
