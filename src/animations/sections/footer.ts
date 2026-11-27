import { gsap, type MQConditions } from "../gsap";
import { revealIn } from "../reveal";

/** Footer (§5.8): wordmark fills bottom-up like a charge bar; columns reveal. */
export function footerAnimation(footer: HTMLElement, cond: MQConditions = {}) {
  revealIn(footer, undefined, 0.06);
  const wordmark = footer.querySelector("[data-wordmark]");
  const fill = footer.querySelector<HTMLElement>("[data-wordmark-fill]");
  const label = footer.querySelector<HTMLElement>("[data-wordmark-progress]");
  if (!wordmark || !fill) return;
  const finalLabel = label?.textContent ?? "";
  let last = -1;
  gsap.fromTo(
    fill,
    { clipPath: "inset(100% 0 0 0)" },
    {
      clipPath: "inset(0% 0 0 0)",
      ease: "none",
      scrollTrigger: {
        trigger: wordmark,
        start: "top bottom",
        // Mobile: the wordmark is ~60px tall, so "bottom bottom" was a ~60px scrub (the charge bar jumped
        // 0 → 100% in one flick). Below desktop it fills until the end of the page instead (~350px).
        end: cond.desktop ? "bottom bottom" : "max",
        scrub: 1,
        onUpdate(self) {
          const p = Math.round(self.progress * 100);
          if (label && p !== last) {
            last = p;
            label.textContent = `CHARGING ${p}%`;
          }
        },
      },
    },
  );
  if (label) label.textContent = "CHARGING 0%";
  return () => {
    if (label) label.textContent = finalLabel;
  };
}
