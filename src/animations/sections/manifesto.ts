import { gsap } from "../gsap";
import { q, revealIn } from "../reveal";

/** Manifesto (§5.2): scrubbed word-by-word light-up, rule, staggered body. */
export function manifestoAnimation(section: HTMLElement) {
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
        scrollTrigger: { trigger: statement, start: "top 75%", end: "bottom 45%", scrub: 0.6 },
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
