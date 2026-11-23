import type { PerformanceContent } from "@/types/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpecCounter } from "@/components/shared/SpecCounter";
import { SpecTable } from "@/components/shared/SpecTable";
import { PowerCurve } from "@/components/visuals/PowerCurve";

/**
 * Performance (§3.3). Hooks: data-split title, data-reveal lead,
 * data-counter ×4 (data-counter-group wrapper), data-curve*, data-spec-row.
 */
export function Performance({ content }: { content: PerformanceContent }) {
  return (
    <section id="performance" aria-labelledby="performance-title" className="section-y relative bg-graphite">
      <div className="container-v">
        <SectionHeader
          index={content.index}
          label={content.label}
          title={content.title}
          titleId="performance-title"
          lead={content.lead}
          align="split"
        />

        <div
          data-counter-group=""
          className="mt-16 grid grid-cols-2 border-y border-line lg:mt-24 lg:grid-cols-4"
        >
          {content.stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex h-40 flex-col border-line py-5 lg:h-60 lg:py-6 ${
                i % 2 === 1 ? "border-l pl-4 lg:pl-6" : "pr-4 lg:pr-6"
              } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
            >
              <SpecCounter value={s.value} decimals={s.decimals} unit={s.unit} label={s.label} className="h-full" />
            </div>
          ))}
        </div>

        <div className="grid-v mt-16 gap-y-12 lg:mt-24">
          <div className="col-span-full lg:col-span-8">
            <PowerCurve title={content.chartTitle} caption={content.chartCaption} />
          </div>
          <SpecTable rows={content.table} className="col-span-full lg:col-span-4 lg:col-start-9" />
        </div>
      </div>
    </section>
  );
}
