import type { Feature } from "@/types/content";
import { MediaFrame } from "@/components/media/MediaFrame";
import { MonoLabel } from "@/components/ui/MonoLabel";

type Props = { feature: Feature; index: number };

/**
 * One design feature. Mobile: card (visual 4:3 on top, text below).
 * Desktop: full-height panel, text 5/12 left, visual 7/12 right.
 * Hooks: [data-panel=index], [data-panel-label], [data-panel-title] (data-split),
 * [data-panel-body], [data-stat-rule], [data-stat-value], [data-panel-visual].
 */
export function FeaturePanel({ feature, index }: Props) {
  const titleId = `feature-${feature.id}-title`;
  return (
    <article
      data-panel={index}
      aria-labelledby={titleId}
      className="flex w-full flex-col gap-8 lg:h-full lg:w-[min(78vw,1120px)] lg:shrink-0 lg:flex-row-reverse lg:items-center lg:gap-[var(--gutter)]"
    >
      <div data-panel-visual="" className="lg:w-[calc(58.333%-var(--gutter)/2)]">
        <MediaFrame media={feature.media} className="glow-card" />
      </div>
      <div className="@container flex flex-col lg:h-[min(72vh,640px)] lg:w-[calc(41.667%-var(--gutter)/2)] lg:pr-8">
        <MonoLabel as="p" tone="cyan" data-panel-label="">
          {feature.code}
        </MonoLabel>
        <h3 id={titleId} data-split="" data-panel-title="" className="fit-h2 mt-5 text-h2">
          {feature.title}
        </h3>
        <p data-panel-body="" className="measure mt-6 text-body text-silver">
          {feature.body}
        </p>
        <div className="mt-10 lg:mt-auto">
          <span data-stat-rule="" aria-hidden="true" className="block h-px origin-left bg-line" />
          <p className="display mt-5 flex items-baseline gap-2 text-h2 text-white" data-stat-value="">
            <span className="tabular">{feature.stat.value}</span>
            {feature.stat.unit && <span className="mono text-mute normal-case">{feature.stat.unit}</span>}
          </p>
          <p className="mono mt-3 text-mute">{feature.stat.label}</p>
        </div>
      </div>
    </article>
  );
}
