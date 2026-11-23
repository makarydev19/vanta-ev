import { gsap, ScrollTrigger } from "../gsap";

/** Header hide-on-scroll-down / show-on-up after 400px (§5.0). */
export function headerAnimation() {
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  if (!header) return;
  let hidden = false;
  const show = () => {
    if (!hidden) return;
    hidden = false;
    gsap.to(header, { yPercent: 0, duration: 0.4, ease: "power3.out", overwrite: true });
  };
  const hide = () => {
    if (hidden) return;
    hidden = true;
    gsap.to(header, { yPercent: -100, duration: 0.4, ease: "power3.out", overwrite: true });
  };
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate(self) {
      if (header.contains(document.activeElement)) return show();
      if (self.scroll() < 400 || self.direction < 0) show();
      else hide();
    },
  });
  header.addEventListener("focusin", show);
  return () => {
    header.removeEventListener("focusin", show);
    gsap.set(header, { clearProps: "transform" });
  };
}

/** Scroll rail fill bound to page progress (scrub 0.3). */
export function railAnimation() {
  const fill = document.querySelector("[data-rail-fill]");
  if (!fill) return;
  gsap.fromTo(
    fill,
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: "none",
      transformOrigin: "50% 0%",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    },
  );
}
