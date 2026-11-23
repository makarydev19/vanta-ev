import type { InteriorContent } from "@/types/content";
import { BlueprintGrid } from "@/components/fx/BlueprintGrid";
import { HudCorners } from "@/components/fx/HudCorners";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HudCallout } from "@/components/shared/HudCallout";
import { TelemetryStrip } from "@/components/shared/TelemetryStrip";
import { InteriorWireframe } from "@/components/visuals/InteriorWireframe";
import { WIRE_MOBILE_CROP, WIRE_VIEWBOX } from "@/content/interior";

/** Convert a full-viewBox % x to the 4:3 mobile crop % x */
function mobileX(xPct: number) {
  const x = (xPct / 100) * WIRE_VIEWBOX.w;
  return ((x - WIRE_MOBILE_CROP.x0) / (WIRE_MOBILE_CROP.x1 - WIRE_MOBILE_CROP.x0)) * 100;
}

/**
 * Interior / HUD (§3.5). Pinned on desktop ([data-pin="interior"]).
 * Desktop: anchored callouts over a 16:9 wireframe. Mobile: 4:3 crop with
 * letter badges and a numbered list below.
 * Hooks: data-wire-path, data-hud-path, data-callout, data-callout-badge,
 * data-telemetry, data-wire-stage (scale push-in).
 */
export function Interior({ content }: { content: InteriorContent }) {
  return (
    <section
      id="interior"
      aria-labelledby="interior-title"
      data-pin="interior"
      className="section-y relative isolate overflow-hidden bg-void"
    >
      <BlueprintGrid className="-z-10" />
      <div className="container-v">
        <div className="grid-v">
          <div className="col-span-full lg:col-span-8">
            <SectionHeader
              index={content.index}
              label={content.label}
              title={content.title}
              titleId="interior-title"
              lead={content.lead}
            />
          </div>
        </div>

        <div className="grid-v mt-12 lg:mt-16">
          <div className="col-span-full lg:col-start-2 lg:col-end-12">
            <div data-wire-stage="" className="relative aspect-[4/3] lg:aspect-[16/9]">
              <div className="absolute inset-0">
                <InteriorWireframe title={content.wireframeTitle} />
              </div>
              <HudCorners tone="steel" />

              {/* <1280px: letter badges only (mobile uses the 4:3 crop) */}
              {[false, true].map((full) => (
                <div
                  key={String(full)}
                  aria-hidden="true"
                  className={full ? "hidden lg:block min-[1280px]:hidden" : "lg:hidden"}
                >
                  {content.callouts.map((c) => (
                    <span
                      key={c.letter}
                      data-callout-badge={c.letter}
                      className="mono absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cyan bg-void text-[10px] text-cyan"
                      style={{ left: `${full ? c.anchor.x : mobileX(c.anchor.x)}%`, top: `${c.anchor.y}%` }}
                    >
                      {c.letter}
                    </span>
                  ))}
                </div>
              ))}

              {/* Desktop: anchored callouts */}
              <ul className="absolute inset-0 m-0 hidden list-none p-0 min-[1280px]:block" aria-label="Cabin features">
                {content.callouts.map((c) => (
                  <HudCallout key={c.letter} {...c} />
                ))}
              </ul>
            </div>
          </div>
        </div>

        <ul className="mt-10 list-none p-0 lg:grid lg:grid-cols-2 min-[1280px]:hidden! lg:gap-x-8" aria-label="Cabin features" data-reveal-stagger="">
          {content.callouts.map((c) => (
            <HudCallout key={c.letter} {...c} variant="list" />
          ))}
        </ul>

        <div className="mt-12 lg:mt-20">
          <TelemetryStrip items={content.telemetry} />
        </div>
      </div>
    </section>
  );
}
