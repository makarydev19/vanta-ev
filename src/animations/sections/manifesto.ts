import { gsap, type MQConditions } from "../gsap";
import { q, revealIn } from "../reveal";

/** Manifesto (§5.2): scrubbed word-by-word light-up, rule, staggered body. */
export function manifestoAnimation(section: HTMLElement, cond: MQConditions = {}) {
  const words = q(section, "[data-scrub-word]");
  const statement = section.querySelector("[data-scrub-text]");
  if (statement && words.length) {
    // opacity only (transform/opacity rule): white at 0.14 ≈ the #3A414C start tone
    gsap.fromTo(
      words,
      { opacity: 0.14 },
      {
        opacity: 1,
        ease: "none",
        stagger: { each: 0.1 },
        // Mobile: "top 75%" → "bottom 45%" was ~390px on a phone, which one flick crossed in a few
        // frames, so the 14 words "just appeared". The longer range lights them up while the statement
        // travels from the bottom of the screen to its upper third (~620px).
        scrollTrigger: cond.desktop
          ? { trigger: statement, start: "top 75%", end: "bottom 45%", scrub: 0.6 }
          : { trigger: statement, start: "top 88%", end: "bottom 30%", scrub: 0.6 },
      },
    );
  }

  const rule = section.querySelector("[data-manifesto-rule]");
  if (rule) {
    gsap.from(rule, {
      scaleX: 0,
      transformOrigin: "0% 50%",
      duration: 0.9,
      scrollTrigger: { trigger: rule, start: "top 80%", once: true },
    });
  }

  revealIn(section, (el) => el.hasAttribute("data-signature"), 0.12);
  const sig = section.querySelector("[data-signature]");
  if (sig) {
    gsap.from(sig, {
      opacity: 0,
      duration: 0.9,
      delay: 0.3,
      scrollTrigger: { trigger: sig, start: "top 90%", once: true },
    });
  }
}
