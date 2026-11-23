import { Fragment } from "react";
import type { ReserveContent } from "@/types/content";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { SpecCounter } from "@/components/shared/SpecCounter";
import { pad } from "@/lib/format";
import { ReserveForm } from "./ReserveForm";

/**
 * Reserve (§3.7). Hooks: data-reserve-99 (parallax), data-split title,
 * data-reveal sub/body, data-counter (slots, from 99 → 63, pad 3),
 * data-form-card (clip-path reveal), data-form-underglow (scaleX).
 */
export function Reserve({ content }: { content: ReserveContent }) {
  return (
    <section
      id="reserve"
      aria-labelledby="reserve-title"
      className="section-y relative isolate flex min-h-[100svh] items-center overflow-hidden bg-void"
    >
      <p
        aria-hidden="true"
        data-reserve-99=""
        className="display text-outline pointer-events-none absolute -right-[10vw] -top-[4vw] -z-10 m-0 select-none text-[120vw] leading-[0.8] lg:right-[-4vw] lg:top-1/2 lg:-translate-y-1/2 lg:text-[60vw]"
        style={{ WebkitTextStroke: "1px var(--c-line)" }}
      >
        99
      </p>
      <div className="container-v">
        <div className="grid-v gap-y-12">
          <div className="col-span-full lg:col-span-6">
            <MonoLabel as="p" data-reveal="">
              {content.index} — {content.label}
            </MonoLabel>
            <h2 id="reserve-title" data-split="" className="mt-5 text-h1 lg:mt-6">
              {/* Hyphenated halves in their own spans (+ <wbr>) so SplitText treats them as
                  separate words: "NINETY-" / "NINE" then breaks at the hyphen instead of
                  mid-word ("NINETY-NI / NE") and line masks stay one row each */}
              {content.title.split(/(?<=-)/).map((part, i) => (
                <Fragment key={i}>
                  {i > 0 && <wbr />}
                  <span>{part}</span>
                </Fragment>
              ))}
            </h2>
            <p data-reveal="" className="display mt-6 text-h2 text-mute">
              {content.sub}
            </p>
            <p data-reveal="" className="measure mt-8 text-body text-silver">
              {content.body}
            </p>
            <SpecCounter
              value={content.slots.remaining}
              from={content.slots.total}
              pad={3}
              unit={`/ ${pad(content.slots.total, 3)}`}
              label={content.slots.label}
              size="inline"
              className="mt-10"
            />
          </div>
          <div className="col-span-full md:col-span-6 md:col-start-2 lg:col-span-5 lg:col-start-8">
            <div className="relative">
              <div data-form-card="" className="border border-line bg-panel p-6 lg:p-10">
                <ReserveForm content={content} />
              </div>
              <span
                aria-hidden="true"
                data-form-underglow=""
                className="absolute -bottom-px left-[10%] right-[10%] h-px bg-cyan shadow-[0_0_24px_4px_var(--c-cyan-glow)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
