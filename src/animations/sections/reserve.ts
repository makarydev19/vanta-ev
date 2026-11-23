import { gsap } from "../gsap";
import { counter, q, revealIn, splitAll } from "../reveal";

/** Reserve (§5.7): outline 99 parallax, split title, slots count-down, form card wipe. */
export function reserveAnimation(section: HTMLElement) {
  splitAll(section);
  revealIn(section);

  const big = section.querySelector("[data-reserve-99]");
  if (big) {
    gsap.fromTo(
      big,
      { yPercent: 20, x: 0 },
      {
        yPercent: -20,
        x: () => -0.04 * window.innerWidth,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      },
    );
  }

  const cleanups = q(section, "[data-counter]").map((el) => counter(el, { duration: 1.6, start: "top 75%" }));

  const card = section.querySelector("[data-form-card]");
  if (card) {
    const glow = section.querySelector("[data-form-underglow]");
    const fields = q(card, "[data-field], [data-reserve-form] > div:last-child");
    const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 80%", once: true } });
    tl.fromTo(
      card,
      { clipPath: "inset(0 0 100% 0)" },
      { clipPath: "inset(0 0 0% 0)", duration: 1, ease: "power4.inOut", clearProps: "clipPath" },
    )
      .from(fields, { y: 24, opacity: 0, duration: 0.8, stagger: 0.06 }, 0.55)
      .from(glow, { scaleX: 0, duration: 1.2 }, 0.4);
  }
  return () => cleanups.forEach((c) => c());
}
