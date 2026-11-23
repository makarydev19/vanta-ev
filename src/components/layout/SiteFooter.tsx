import type { FooterContent } from "@/types/content";
import { Wordmark } from "@/components/shared/Wordmark";

/**
 * Footer (§3.8). Hooks: [data-footer-col] (reveal stagger), data-wordmark*,
 * [data-back-to-top] (lenis.scrollTo(0)).
 */
export function SiteFooter({ content }: { content: FooterContent }) {
  return (
    <footer className="relative border-t border-line bg-void pt-[var(--section-y)]" data-site-footer="">
      <div className="container-v">
        <nav aria-label="Footer" className="grid-v gap-y-10" data-reveal-stagger="">
          {content.columns.map((col) => (
            <div key={col.title} data-footer-col="" className="col-span-2 md:col-span-2 lg:col-span-3">
              <h2 className="mono m-0 text-mute">{col.title}</h2>
              <ul className="mt-5 flex list-none flex-col gap-3 p-0">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="link-underline break-words text-[0.9375rem] text-silver transition-colors duration-200 hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-16 lg:mt-24">
          <Wordmark
            text={content.wordmark}
            className="[--wordmark-size:calc((min(100vw,1600px)-2*var(--margin))/5.2)]"
          />
          <p aria-hidden="true" className="mono mt-4 text-right text-mute" data-wordmark-progress="">
            CHARGING 100%
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line py-8 md:flex-row md:items-center md:justify-between">
          <p className="mono m-0 text-mute">{content.copyright}</p>
          <p className="mono m-0 text-mute">{content.credit}</p>
          <a href="#top" data-back-to-top="" className="mono link-underline self-start text-mute hover:text-white md:self-auto">
            {content.backToTop}
          </a>
        </div>
        <p className="m-0 pb-8 text-small text-mute">
          {content.legal}
        </p>
      </div>
    </footer>
  );
}
