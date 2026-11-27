import { gsap, SplitText, type MQConditions } from "../gsap";
import { drawable, q } from "../reveal";

/** Remove the pre-hydration "anim-pending" veil (see layout.tsx / globals.css) */
export function releaseVeil() {
  document.documentElement.classList.remove("anim-pending");
}

/**
 * Hero (§5.1): load timeline (fonts-ready) + pinned scroll scrub.
 * Static markup is the lit end state; this only sets start states when
 * motion is allowed, so reduced-motion / no-JS users see the car lit.
 */
export function heroAnimation(section: HTMLElement, cond: MQConditions) {
  const desktop = !!cond.desktop;
  const $ = <T extends Element = HTMLElement>(sel: string) => section.querySelector<T>(sel);
  const $$ = (sel: string) => q(section, sel);

  const car = $("[data-hero-car]");
  const title = $("[data-hero-title]");
  const outline = $("[data-hero-outline]");
  const fill = $("[data-hero-fill]");
  const rim = $$("[data-car-rim]");
  const lights = $$("[data-car-lights], [data-car-underglow]");
  const sweepBar = $("[data-sweep-bar]");
  const revealRect = $("[data-reveal-rect]");
  const spokes = $$("[data-car-wheels] .spokes");
  const wing = $("[data-car-wing]");
  const text = $("[data-hero-text]");
  const items = $$("[data-hero-item]");
  const meta = $("[data-hero-meta]");
  const metaKids = meta ? (Array.from(meta.children) as HTMLElement[]) : [];
  const grid = $("[data-blueprint]");
  const glow = $("[data-floor-glow]");
  const corners = $$("[data-hero-corners] [data-corner], [data-hero-coords] > *");
  const cue = $("[data-scroll-cue-line]");

  // ---------------------------------------------------------------- load
  // If hydration was very slow, the CSS failsafe has already revealed the
  // hero — don't hide it again, just skip the intro.
  const late = performance.now() > 2800;
  let split: SplitText | null = null;
  let cueLoop: gsap.core.Timeline | null = null;
  let cueIO: IntersectionObserver | null = null;
  const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });

  if (!late) {
    if (outline) {
      split = SplitText.create(outline, { type: "chars", mask: "chars", aria: "auto" });
    }
    drawable(rim);
    gsap.set(grid, { opacity: 0 });
    gsap.set(corners, { opacity: 0, x: (i: number) => (i % 2 ? 12 : -12) });
    gsap.set(lights, { opacity: 0 });
    gsap.set(glow, { opacity: 0, scaleX: 0.4 });
    if (split) gsap.set(split.chars, { yPercent: 110 });
    gsap.set([...items, ...metaKids], { opacity: 0, y: 24 });
    gsap.set(cue, { scaleY: 0, transformOrigin: "50% 0%" });

    intro
      .to(grid, { opacity: 0.25, duration: 1.2, ease: "power3.out" }, 0)
      .to(corners, { opacity: 1, x: 0, duration: 0.8, stagger: 0.06 }, 0)
      .to(rim, { strokeDashoffset: 0, duration: 1.6, ease: "power4.inOut" }, 0.2)
      .to(lights, { keyframes: { opacity: [0, 0.8, 0.2, 1] }, duration: 0.4, ease: "none" }, 0.6)
      .to(glow, { opacity: 1, scaleX: 1, duration: 1.2 }, 0.9)
      .to(split ? split.chars : [], { yPercent: 0, duration: 1.2, stagger: 0.04 }, 1.0)
      .to([...items, ...metaKids], { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 1.4)
      .to(cue, { scaleY: 1, duration: 0.6, ease: "power3.out" }, 2.0)
      .add(() => {
        if (!cue) return;
        // pulse: grow from top, retract to bottom, loop
        cueLoop = gsap
          .timeline({ repeat: -1, repeatDelay: 0.2 })
          .set(cue, { transformOrigin: "50% 100%" })
          .to(cue, { scaleY: 0, duration: 0.8, ease: "sine.inOut" })
          .set(cue, { transformOrigin: "50% 0%" })
          .to(cue, { scaleY: 1, duration: 0.8, ease: "sine.inOut" });
        // Only while the cue is on screen: an endless loop forces a style + paint + commit every
        // frame, wherever the user is on the page.
        cueIO = new IntersectionObserver(([e]) => (e.isIntersecting ? cueLoop?.resume() : cueLoop?.pause()));
        cueIO.observe(cue);
      });
  }
  releaseVeil();

  let started = false;
  const play = () => {
    if (started) return;
    started = true;
    intro.play();
  };
  document.fonts?.ready.then(play, play);
  // never wait on fonts for more than ~1.2s
  const fallback = gsap.delayedCall(1.2, play);

  // -------------------------------------------------------------- scroll
  gsap.set(sweepBar, { x: -600 });
  gsap.set(revealRect, { attr: { width: 0 } });
  gsap.set(wing, { opacity: 0, y: 12 });

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: desktop ? "+=150%" : "+=100%",
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });
  tl.to(sweepBar, { x: 1900, duration: 0.55 }, 0)
    .to(revealRect, { attr: { width: 1600 }, duration: 0.5 }, 0.1)
    .fromTo(fill, { "--sweep": "0%" }, { "--sweep": "100%", duration: 0.5, immediateRender: true }, 0)
    // CSS `rotate` via a custom property: honours the spokes' fill-box/centre origin
    .fromTo(spokes, { "--spin": "0deg" }, { "--spin": desktop ? "220deg" : "140deg", duration: 0.5 }, 0.2)
    .to(title, { yPercent: -30, opacity: 0.35, duration: 0.5 }, 0.3)
    .to(wing, { opacity: 1, y: 0, duration: 0.25 }, 0.55)
    .to(text, { opacity: 0, y: -40, duration: 0.3 }, 0.7)
    .to(meta, { opacity: 0, duration: 0.3 }, 0.7)
    // keep the timeline exactly 1 unit long
    .set({}, {}, 1);
  if (desktop) tl.to(car, { scale: 1.08, yPercent: -4, duration: 0.5 }, 0.3);

  return () => {
    fallback.kill();
    cueIO?.disconnect();
    split?.revert();
  };
}
