import { gsap } from "../gsap";
import { counter, q, revealIn, splitAll } from "../reveal";

/** Performance (§5.3): split title, counters, power-curve scrub, spec table. */
export function performanceAnimation(section: HTMLElement) {
  splitAll(section);
  revealIn(section);

  const cleanups: (() => void)[] = [];

  // Counters + their rules / labels
  const group = section.querySelector("[data-counter-group]") ?? section;
  q(section, "[data-counter]").forEach((el, i) => {
    cleanups.push(counter(el, { delay: i * 0.12, trigger: group, start: "top 80%" }));
    const rule = el.querySelector("[data-counter-rule]");
    const sub = q(el, "[data-counter-unit], [data-counter-label]");
    const st = { trigger: group, start: "top 80%", once: true };
    if (rule) {
      gsap.from(rule, {
        scaleX: 0,
        transformOrigin: "0% 50%",
        duration: 0.9,
        ease: "power3.out",
        delay: i * 0.12,
        scrollTrigger: st,
      });
    }
    gsap.from(sub, { y: 12, opacity: 0, duration: 0.9, delay: 0.4 + i * 0.12, scrollTrigger: st });
  });

  // Power curve — scrubbed draw
  const chart = section.querySelector("[data-power-curve]");
  const curve = section.querySelector("[data-curve]");
  if (chart && curve) {
    const area = section.querySelector("[data-curve-area]");
    const marker = section.querySelector("[data-curve-marker]");
    const ticks = q(section, "[data-curve-tick]");
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: chart, start: "top 75%", end: "top 25%", scrub: 1 },
    });
    // The stretched SVG (preserveAspectRatio="none" + non-scaling strokes)
    // makes dash maths unreliable, so the line is wiped with clip-path in
    // lockstep with the area fill.
    tl.fromTo([curve, area], { clipPath: "inset(-10% 100% -10% 0)" }, { clipPath: "inset(-10% 0% -10% 0)", duration: 1 }, 0)
      .fromTo(ticks, { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.03 }, 0)
      .fromTo(marker, { scale: 0 }, { scale: 1, duration: 0.15, ease: "back.out(2)" }, 0.85);
  }

  // Spec table hairlines
  const rules = q(section, "[data-spec-rule]");
  if (rules.length) {
    gsap.from(rules, {
      scaleX: 0,
      transformOrigin: "0% 50%",
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: { trigger: rules[0], start: "top 85%", once: true },
    });
  }

  return () => cleanups.forEach((c) => c());
}
