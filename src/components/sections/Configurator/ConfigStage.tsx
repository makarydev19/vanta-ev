"use client";

import { useEffect, useRef } from "react";
import type { Paint, WheelOption } from "@/types/content";
import { PaintName } from "@/animations/PaintName";
import { paintSweep } from "@/animations/sections/configurator";
import { prefersReducedMotion } from "@/animations/gsap";
import { CarSilhouette } from "@/components/visuals/CarSilhouette";
import { HudCorners } from "@/components/fx/HudCorners";
import { MonoLabel } from "@/components/ui/MonoLabel";

type Props = { paint: Paint; wheel: WheelOption; view: string };

/**
 * Car stage with floor reflection (§3.6).
 * Hooks: data-glow-boost, data-config-car, data-config-reflection,
 * data-paint-name (AnimatePresence popLayout per char), data-sweep-bar
 * (inside the car; one-shot sweep on paint change).
 */
export function ConfigStage({ paint, wheel, view }: Props) {
  const carRef = useRef<HTMLDivElement>(null);
  const firstPaint = useRef(paint.id);

  // One-shot "re-light" sweep whenever the paint changes (not on mount)
  useEffect(() => {
    if (paint.id === firstPaint.current) return;
    firstPaint.current = "";
    if (!prefersReducedMotion()) paintSweep(carRef.current);
  }, [paint.id]);

  return (
    <div data-glow-boost="" data-config-stage="" className="relative">
      <div className="relative flex aspect-[16/10] flex-col justify-center overflow-hidden border border-line bg-void lg:aspect-auto lg:min-h-[min(60vh,560px)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 60% 35% at 50% 62%, var(--c-cyan-glow), transparent 70%)" }}
        />
        <HudCorners inset={12} />
        <MonoLabel className="absolute left-8 top-5 lg:left-10 lg:top-8">{view}</MonoLabel>
        <div className="relative mx-auto w-[92%] lg:w-[88%]">
          <div data-config-car="" ref={carRef}>
            <CarSilhouette variant="config" paint={{ base: paint.base, hi: paint.hi }} wheel={wheel.variant} />
          </div>
          <div
            data-config-reflection=""
            aria-hidden="true"
            className="pointer-events-none -mt-[6%] -scale-y-100 opacity-[0.12]"
            style={{
              maskImage: "linear-gradient(to top, #000 0%, transparent 55%)",
              WebkitMaskImage: "linear-gradient(to top, #000 0%, transparent 55%)",
            }}
          >
            <CarSilhouette variant="config" decorative paint={{ base: paint.base, hi: paint.hi }} wheel={wheel.variant} />
          </div>
        </div>
        <PaintName
          name={paint.name}
          data-paint-name=""
          className="display absolute bottom-6 left-6 m-0 hidden text-h3 text-white lg:block"
        />
      </div>
      <PaintName name={paint.name} className="display mt-4 overflow-hidden text-h3 text-white lg:hidden" data-paint-name-mobile="" />
    </div>
  );
}
