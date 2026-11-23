import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * Single place where GSAP plugins are registered (§5.0). Every animation
 * module imports gsap / ScrollTrigger / SplitText from here so registration
 * always happens exactly once, before first use.
 */
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
gsap.defaults({ ease: "expo.out", duration: 1.2 });

/** matchMedia conditions shared by every scroll timeline (§5.0) */
export const MQ = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;

export type MQConditions = { desktop?: boolean; mobile?: boolean; reduce?: boolean };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(MQ.reduce).matches;

/** Fine pointer + hover (mouse / trackpad) and motion allowed */
export const finePointer = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)").matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };
