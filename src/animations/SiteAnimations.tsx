"use client";

import { gsap, MQ, ScrollTrigger, useGSAP, type MQConditions } from "./gsap";
import { usePointerEffects } from "./usePointerEffects";
import { heroAnimation, releaseVeil } from "./sections/hero";
import { manifestoAnimation } from "./sections/manifesto";
import { performanceAnimation } from "./sections/performance";
import { designAnimation } from "./sections/design";
import { interiorAnimation } from "./sections/interior";
import { configuratorAnimation } from "./sections/configurator";
import { reserveAnimation } from "./sections/reserve";
import { footerAnimation } from "./sections/footer";
import { headerAnimation, railAnimation } from "./sections/chrome";

type Setup = (el: HTMLElement, cond: MQConditions) => void | (() => void);

/**
 * Page-level GSAP orchestrator. Renders nothing; mounted once after the page
 * sections. Each section gets its own scoped gsap.matchMedia (desktop /
 * mobile / reduce) created inside useGSAP's context, so everything — tweens,
 * ScrollTriggers, pins, SplitText — is reverted on unmount or when a media
 * query flips. Under reduced motion nothing is set: the static markup is the
 * end state. Sections are wired in DOM order so pin spacing is measured
 * top-down.
 */
export function SiteAnimations() {
  usePointerEffects();

  useGSAP(() => {
    const sections: [string, Setup][] = [
      ['[data-pin="hero"]', heroAnimation],
      ["#manifesto", manifestoAnimation],
      ["#performance", performanceAnimation],
      ['[data-pin="design"]', designAnimation],
      ['[data-pin="interior"]', interiorAnimation],
      ["#configure", configuratorAnimation],
      ["#reserve", reserveAnimation],
      ["[data-site-footer]", footerAnimation],
    ];

    // Page chrome
    const chrome = gsap.matchMedia();
    chrome.add("(prefers-reduced-motion: no-preference)", () => {
      railAnimation();
      return headerAnimation();
    });

    for (const [sel, setup] of sections) {
      const el = document.querySelector<HTMLElement>(sel);
      if (!el) continue;
      const mm = gsap.matchMedia(el);
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        const cond = ctx.conditions as MQConditions;
        return setup(el, cond) ?? undefined;
      });
    }

    // Reduced motion (or a section missing): never leave the veil on
    releaseVeil();

    // Recalculate once webfonts have settled (line wraps change heights)
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      alive = false;
      window.removeEventListener("load", onLoad);
    };
  });

  return null;
}
