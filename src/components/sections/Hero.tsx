import type { HeroContent } from "@/types/content";
import { BlueprintGrid } from "@/components/fx/BlueprintGrid";
import { HudCorners } from "@/components/fx/HudCorners";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { CarSilhouette } from "@/components/visuals/CarSilhouette";

/**
 * Hero (§3.1). Pinned by the animation agent ([data-pin="hero"]).
 * Static markup = reduced-motion end state (car lit, rim drawn, lights on).
 * Hooks: data-hero-grid, data-floor-glow, data-hero-title, data-hero-outline
 * (data-split chars), data-hero-fill (--sweep), data-hero-car,
 * data-hero-text (children data-hero-item), data-hero-meta,
 * data-hero-coords, data-scroll-cue-line, data-glow-boost.
 */
export function Hero({ content }: { content: HeroContent }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-pin="hero"
      data-glow-boost=""
      className="relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-void lg:min-h-[720px]"
    >
      {/* 1 — blueprint grid + floor glow */}
      <BlueprintGrid className="-z-10" />
      <div
        aria-hidden="true"
        data-floor-glow=""
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 30% at 50% 78%, var(--c-cyan-glow), transparent 70%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-4 hidden md:block lg:inset-6" data-hero-corners="">
        <HudCorners />
      </div>

      {/* corner coordinates */}
      <div
        aria-hidden="true"
        data-hero-coords=""
        className="container-v pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+24px)] hidden justify-between md:flex"
      >
        <span className="mono text-steel">{content.coordsLeft}</span>
        <span className="mono text-steel">{content.coordsRight}</span>
      </div>

      {/* 2 — UMBRA: outline copy + light-sweep filled copy */}
      <h1
        id="hero-title"
        data-hero-title=""
        className="absolute inset-x-0 top-[22vh] m-0 text-center leading-[0.86] text-[length:min(var(--fs-mega),calc((min(100vw,1600px)-2*var(--margin))/5.7))] lg:top-[18vh]"
      >
        <span className="relative inline-block">
          <span data-hero-outline="" data-split="" className="text-outline block">
            {content.headline}
          </span>
          <span aria-hidden="true" data-hero-fill="" className="sweep-text absolute inset-0 block">
            {content.headline}
          </span>
        </span>
        <span className="sr-only">{content.headlineSuffix}</span>
      </h1>

      {/* 3 — car (px floor on the bottom offset + height-capped width keep the wheels clear of the text block and the roof off most of the headline on short viewports) */}
      <div
        data-hero-car=""
        className="absolute bottom-[max(30vh,270px)] left-1/2 w-[112vw] -translate-x-1/2 lg:bottom-[max(27vh,250px)] lg:w-[min(78vw,120svh)] lg:max-w-[1240px]"
      >
        <CarSilhouette variant="hero" />
      </div>

      {/* 4 — text block + HUD meta */}
      <div className="absolute inset-x-0 bottom-0 pb-6 lg:pb-8">
        <div className="container-v">
          <div className="grid-v">
            <div data-hero-text="" className="col-span-full flex flex-col gap-4 md:col-span-6 lg:col-span-5">
              <MonoLabel as="p" data-hero-item="">
                {content.eyebrow}
              </MonoLabel>
              <p data-hero-item="" className="text-lead font-light text-white">
                {content.sub}
              </p>
              <div data-hero-item="" className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <Button variant="primary" href={content.primaryCta.href} magnetic className="w-full sm:w-auto">
                  {content.primaryCta.label}
                </Button>
                <Button variant="text" href={content.secondaryCta.href} icon="arrow" className="justify-center sm:justify-start">
                  {content.secondaryCta.label}
                </Button>
              </div>
            </div>
          </div>
          <div data-hero-meta="" className="mt-5 flex items-end justify-between lg:mt-8">
            <MonoLabel>{content.metaLeft}</MonoLabel>
            <span className="hidden items-center gap-3 md:flex">
              <MonoLabel>{content.metaRight}</MonoLabel>
              <span aria-hidden="true" data-scroll-cue-line="" className="block h-8 w-px origin-top bg-cyan" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
