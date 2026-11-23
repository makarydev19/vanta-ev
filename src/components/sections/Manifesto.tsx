import type { ManifestoContent } from "@/types/content";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { ScrubText } from "@/components/shared/ScrubText";

/**
 * Manifesto (§3.2). Hooks: data-manifesto-rule (scaleX), data-scrub-text /
 * data-scrub-word, data-reveal-stagger on body columns, data-signature.
 */
export function Manifesto({ content }: { content: ManifestoContent }) {
  return (
    <section id="manifesto" aria-labelledby="manifesto-title" className="section-y relative bg-void">
      <div className="container-v flex min-h-[100vh] flex-col justify-center">
        <div className="grid-v gap-y-8">
          <div className="col-span-full flex items-center gap-4 lg:col-start-2 lg:col-end-12">
            <MonoLabel>
              {content.index} — {content.label}
            </MonoLabel>
            <span aria-hidden="true" data-manifesto-rule="" className="block h-px w-16 origin-left bg-cyan" />
          </div>
          <ScrubText
            id="manifesto-title"
            text={content.statement}
            className="col-span-full m-0 text-h2 lg:col-start-2 lg:col-end-12"
          />
        </div>

        <div className="grid-v mt-12 gap-y-6 lg:mt-24" data-reveal-stagger="">
          <p data-reveal="" className="col-span-full text-body text-silver md:col-span-4 lg:col-start-5 lg:col-end-9">
            {content.columns[0]}
          </p>
          <p data-reveal="" className="col-span-full text-body text-silver md:col-span-4 lg:col-start-9 lg:col-end-13">
            {content.columns[1]}
          </p>
          <MonoLabel as="p" data-signature="" className="col-span-full mt-4 lg:col-start-9 lg:col-end-13">
            {content.signature}
          </MonoLabel>
        </div>
      </div>
    </section>
  );
}
