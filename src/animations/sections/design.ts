import { gsap, ScrollTrigger, type MQConditions } from "../gsap";
import { drawable, q, revealIn, splitAll, splitReveal } from "../reveal";
import { pad } from "@/lib/format";

/** Count a feature stat like "1,100" → only purely numeric values count */
function statCounter(el: HTMLElement | null, st: ScrollTrigger.Vars) {
  const span = el?.querySelector<HTMLElement>(".tabular");
  if (!span) return () => {};
  const final = span.textContent ?? "";
  if (!/^[\d,]+$/.test(final)) return () => {};
  const to = Number(final.replace(/,/g, ""));
  const proxy = { v: 0 };
  // keep the width: the stat sits in a flex row, so reserve with min-width
  span.style.display = "inline-block";
  span.style.minWidth = `${span.getBoundingClientRect().width}px`;
  span.textContent = "0";
  gsap.to(proxy, {
    v: to,
    duration: 1.2,
    ease: "expo.out",
    onUpdate: () => {
      span.textContent = Math.round(proxy.v).toLocaleString("en-GB");
    },
    onComplete: () => {
      span.textContent = final;
    },
    scrollTrigger: { ...st, once: true },
  });
  return () => {
    span.textContent = final;
    span.style.removeProperty("display");
    span.style.removeProperty("min-width");
  };
}

/** Visual loops / scrubs shared by desktop (containerAnimation) and mobile */
function visuals(panel: HTMLElement, base: ScrollTrigger.Vars, desktop: boolean) {
  const flows = q(panel, "[data-flow], [data-wheel-flow]");
  const pulse = panel.querySelector("[data-pulse]");
  const exo = q(panel, "[data-exo-path]");
  const wing = panel.querySelector("[data-wing]");
  const struts = panel.querySelector("[data-wing-struts]");
  const spokes = q(panel, "[data-spokes]");

  if (flows.length) {
    ScrollTrigger.create({
      ...base,
      trigger: panel,
      start: desktop ? "left right" : "top bottom",
      end: desktop ? "right left" : "bottom top",
      toggleClass: { targets: flows, className: "is-flowing" },
    });
  }

  if (pulse) {
    const loop = gsap.fromTo(
      pulse,
      { x: 0 },
      { x: 520, duration: 2.4, ease: "power2.inOut", repeat: -1, repeatDelay: 0.4, paused: true },
    );
    ScrollTrigger.create({
      ...base,
      trigger: panel,
      start: desktop ? "left right" : "top bottom",
      end: desktop ? "right left" : "bottom top",
      onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
    });
  }

  if (exo.length) {
    drawable(exo);
    const ribs = q(panel, "[data-exo-rib], [data-exo-cell]");
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: desktop
        ? { ...base, trigger: panel, start: "left 85%", end: "left 25%", scrub: 1 }
        : { trigger: panel, start: "top 75%", once: true },
    });
    tl.to(exo, { strokeDashoffset: 0, duration: desktop ? 1 : 1.4, stagger: 0.2, ease: desktop ? "none" : "power3.inOut" }, 0).from(
      ribs,
      { opacity: 0, duration: 0.6, stagger: 0.01 },
      0.3,
    );
  }

  if (wing) {
    // static pose = raised; start lowered and lift it
    const lowered = "translate(0 0) rotate(0 212 384)";
    const raised = wing.getAttribute("transform") ?? "translate(0 -36) rotate(-8 212 384)";
    const tl = gsap.timeline({
      defaults: { ease: desktop ? "none" : "power3.inOut" },
      scrollTrigger: desktop
        ? { ...base, trigger: panel, start: "left 60%", end: "left 20%", scrub: 1 }
        : { trigger: panel, start: "top 60%", once: true },
    });
    tl.fromTo(wing, { attr: { transform: lowered } }, { attr: { transform: raised }, duration: 1 }, 0);
    if (struts) tl.fromTo(struts, { scaleY: 0.72, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 1 }, 0);
    // restore the exact authored attribute on revert
    return () => wing.setAttribute("transform", raised);
  }

  if (spokes.length) {
    gsap.fromTo(
      spokes,
      { "--spin": "0deg" },
      {
        "--spin": "540deg",
        ease: "none",
        scrollTrigger: desktop
          ? { ...base, trigger: panel, start: "left right", end: "right left", scrub: 1 }
          : { trigger: panel, start: "top bottom", end: "bottom top", scrub: 1 },
      },
    );
  }
  return () => {};
}

/**
 * Design features (§5.4). Desktop: section pinned, [data-track] tweened
 * sideways (hTween) and every panel animates against it via
 * containerAnimation. Mobile: stacked cards with in-view loops.
 */
export function designAnimation(section: HTMLElement, cond: MQConditions) {
  const track = section.querySelector<HTMLElement>("[data-track]");
  const viewport = section.querySelector<HTMLElement>("[data-track-viewport]");
  const panels = q(section, "[data-panel]").filter((p) => p.dataset.panel !== "0");
  const intro = section.querySelector<HTMLElement>('[data-panel="0"]');
  const cleanups: (() => void)[] = [];
  if (!track || !viewport) return;

  if (!cond.desktop) {
    // ---------------------------------------------------------- mobile
    splitAll(section, (el) => !!el.closest("[data-panel]:not([data-panel='0'])"));
    revealIn(section);
    panels.forEach((panel) => {
      gsap.from(panel, {
        y: 32,
        opacity: 0,
        duration: 0.9,
        scrollTrigger: { trigger: panel, start: "top 85%", once: true },
      });
      const title = panel.querySelector<HTMLElement>("[data-split]");
      if (title) splitReveal(title, { trigger: title, start: "top 85%" });
      cleanups.push(visuals(panel, {}, false));
    });
    return () => cleanups.forEach((c) => c());
  }

  // ------------------------------------------------------------ desktop
  section.dataset.pinned = "true";
  viewport.scrollLeft = 0;
  const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

  if (intro) {
    splitAll(intro);
    revealIn(intro);
    const label = intro.querySelector("[data-panel-label]");
    const hint = intro.querySelector("[data-panel-hint]");
    gsap.from([label, hint], {
      opacity: 0,
      x: 24,
      duration: 0.9,
      stagger: 0.3,
      scrollTrigger: { trigger: section, start: "top 70%", once: true },
    });
  }

  const progress = section.querySelector("[data-panel-progress]");
  const counterEl = section.querySelector("[data-panel-counter]");
  const total = panels.length;
  let lastIdx = 1;

  const hTween = gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate(self) {
        if (progress) gsap.set(progress, { scaleX: self.progress });
        const idx = Math.min(total, Math.floor(self.progress * total) + 1);
        if (idx !== lastIdx && counterEl) {
          lastIdx = idx;
          counterEl.textContent = `${pad(idx, 2)} / ${pad(total, 2)}`;
        }
      },
    },
  });
  const base: ScrollTrigger.Vars = { containerAnimation: hTween };

  panels.forEach((panel) => {
    const st: ScrollTrigger.Vars = { ...base, trigger: panel, start: "left 70%" };
    const label = panel.querySelector("[data-panel-label]");
    const title = panel.querySelector<HTMLElement>("[data-panel-title]");
    const body = panel.querySelector("[data-panel-body]");
    const rule = panel.querySelector("[data-stat-rule]");
    const stat = panel.querySelector<HTMLElement>("[data-stat-value]");
    const corners = q(panel, "[data-media-frame] [data-corner]");
    const inner = panel.querySelector("[data-visual-inner]");

    gsap.from(label, { opacity: 0, x: 24, duration: 0.9, scrollTrigger: { ...st, once: true } });
    if (title) splitReveal(title, { duration: 1, stagger: 0.03 }, { ...base, trigger: panel, start: "left 70%" });
    gsap.from(body, { opacity: 0, y: 32, duration: 0.9, delay: 0.15, scrollTrigger: { ...st, once: true } });
    gsap.from(rule, {
      scaleX: 0,
      transformOrigin: "0% 50%",
      duration: 0.9,
      ease: "power3.out",
      delay: 0.25,
      scrollTrigger: { ...st, once: true },
    });
    gsap.from(stat?.parentElement ?? [], { opacity: 0, y: 16, duration: 0.9, delay: 0.3, scrollTrigger: { ...st, once: true } });
    cleanups.push(statCounter(stat, st));
    gsap.from(corners, {
      scale: 0.6,
      opacity: 0,
      duration: 0.6,
      stagger: 0.05,
      scrollTrigger: { ...base, trigger: panel, start: "left 80%", once: true },
    });
    if (inner) {
      gsap.fromTo(
        inner,
        { x: 60 },
        { x: -60, ease: "none", scrollTrigger: { ...base, trigger: panel, start: "left right", end: "right left", scrub: true } },
      );
    }
    cleanups.push(visuals(panel, base, true));
  });

  return () => {
    cleanups.forEach((c) => c());
    delete section.dataset.pinned;
  };
}
