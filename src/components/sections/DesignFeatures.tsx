import type { Feature, FeatureIntro } from "@/types/content";
import { FeaturePanel } from "@/components/shared/FeaturePanel";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { pad } from "@/lib/format";

type Props = { intro: FeatureIntro; features: Feature[] };

/**
 * Design features (§3.4).
 * Desktop (≥1024): [data-pin="design"] section, [data-track-viewport] wrapper
 * and [data-track] flex row of panels (intro 50vw + 4 × min(78vw,1120px), 32px
 * gaps). Without JS the viewport is a native horizontal scroller so every
 * panel stays reachable; the animation agent sets
 * `data-pinned="true"` on the section (CSS switches the viewport to
 * overflow:hidden) and tweens [data-track] x.
 * Mobile: vertical stack of cards, no progress bar.
 * Hooks: data-panel (0 = intro), data-panel-progress (scaleX),
 * data-panel-counter (text "01 / 04").
 */
export function DesignFeatures({ intro, features }: Props) {
  return (
    <section
      id="design"
      aria-labelledby="design-title"
      data-pin="design"
      className="group/design relative bg-void py-[var(--section-y)] lg:h-[100svh] lg:min-h-[680px] lg:py-0"
    >
      <div
        data-track-viewport=""
        role="region"
        aria-label="Design systems"
        tabIndex={0}
        className="scroll-x-thin lg:h-full lg:overflow-x-auto lg:overflow-y-hidden lg:group-data-[pinned=true]/design:overflow-hidden"
      >
        <div
          data-track=""
          className="container-v flex flex-col gap-16 lg:h-full lg:w-max lg:max-w-none lg:flex-row lg:items-center lg:gap-8 lg:pr-[var(--margin)]"
        >
          <div
            data-panel="0"
            className="flex flex-col justify-center lg:h-full lg:w-[50vw] lg:shrink-0 lg:pr-10"
          >
            <MonoLabel as="p" data-panel-label="">
              {intro.index} — {intro.label}
            </MonoLabel>
            <h2 id="design-title" data-split="" className="mt-5 text-h1 lg:mt-6 lg:text-[length:min(var(--fs-h1),5.2vw)]">
              {intro.title}
            </h2>
            <p data-reveal="" className="measure mt-6 text-lead font-light text-silver">
              {intro.body}
            </p>
            <MonoLabel as="p" tone="cyan" className="mt-8 lg:mt-12" data-panel-hint="">
              {intro.hint}
            </MonoLabel>
          </div>
          {features.map((f, i) => (
            <FeaturePanel key={f.id} feature={f} index={i + 1} />
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="container-v pointer-events-none absolute inset-x-0 bottom-8 hidden items-center gap-6 lg:flex"
      >
        <span className="relative block h-px flex-1 bg-line">
          <span data-panel-progress="" className="absolute inset-0 origin-left scale-x-0 bg-cyan" />
        </span>
        <span data-panel-counter="" className="mono text-mute tabular">
          {pad(1, 2)} / {pad(features.length, 2)}
        </span>
      </div>
    </section>
  );
}
