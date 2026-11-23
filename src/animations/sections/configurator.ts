import { gsap } from "../gsap";
import { q, splitAll } from "../reveal";

/** Configurator stage entrance (§5.6) — GSAP, once at "top 70%". */
export function configuratorAnimation(section: HTMLElement) {
  splitAll(section);
  const stage = section.querySelector("[data-config-stage]");
  const car = section.querySelector("[data-config-car]");
  const reflection = section.querySelector("[data-config-reflection]");
  const groups = q(section, "[data-option-group], [data-price-summary]");
  const label = q(section, "[data-reveal]");
  const st = { trigger: stage ?? section, start: "top 70%", once: true };

  gsap.from(label, { y: 32, opacity: 0, duration: 0.9, scrollTrigger: { trigger: section, start: "top 85%", once: true } });
  gsap.from(car, { x: -80, opacity: 0, duration: 1.2, scrollTrigger: st });
  gsap.from(reflection, { opacity: 0, duration: 1.2, delay: 0.3, scrollTrigger: st });
  gsap.from(groups, { y: 32, opacity: 0, duration: 0.9, stagger: 0.1, scrollTrigger: st });
}

/** One-shot light sweep across the configurator car on paint change */
export function paintSweep(root: Element | null) {
  if (!root) return;
  const bars = root.querySelectorAll("[data-sweep-bar]");
  if (!bars.length) return;
  gsap.fromTo(bars, { x: -600 }, { x: 1900, duration: 0.9, ease: "power4.inOut", overwrite: true });
}
