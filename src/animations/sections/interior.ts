import { gsap, ScrollTrigger, type MQConditions } from "../gsap";
import { drawable, q, revealIn, splitAll } from "../reveal";
import { formatNumber } from "@/lib/format";

const hudOrder = (el: Element) =>
  Number((el as HTMLElement).dataset.hudOrder ?? (el.closest("[data-hud-order]") as HTMLElement | null)?.dataset.hudOrder ?? 0);

/**
 * Interior HUD (§5.5). Desktop: pinned +120% scrubbed draw sequence
 * (structure → cyan HUD → callouts A–D → speed count + push-in).
 * Mobile: same draw, scrubbed through the section without a pin.
 * Telemetry counts in on enter, then jitters while in view.
 */
export function interiorAnimation(section: HTMLElement, cond: MQConditions) {
  const desktop = !!cond.desktop;
  splitAll(section);
  revealIn(section);

  const stage = section.querySelector<HTMLElement>("[data-wire-stage]");
  const wire = q(section, "[data-wire-path]");
  const hud = q(section, "[data-hud-path]");
  const drawHud = hud.filter((p) => p.hasAttribute("pathLength"));
  const fadeHud = hud.filter((p) => !drawHud.includes(p)); // dashed racing line
  const speed = section.querySelector<SVGTextElement>("[data-hud-speed]");
  const soc = section.querySelector<SVGTextElement>("[data-hud-soc]");
  const callouts = q(section, "[data-callout]:not([data-callout-variant='list'])");
  const badges = q(section, "[data-callout-badge]").filter((b) => b.offsetParent !== null);

  const speedFinal = speed?.textContent ?? "248";
  const socFinal = soc?.textContent ?? "87";
  const nums = { speed: 0, soc: 0 };

  drawable(wire);
  drawable(drawHud);
  gsap.set(fadeHud, { opacity: 0 });

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: desktop
      ? // pin the section once the wireframe stage is centred, so the draw is in view
        { trigger: stage ?? section, pin: section, start: "center center", end: "+=120%", scrub: 1, anticipatePin: 1 }
      : { trigger: stage ?? section, start: "top 70%", end: "bottom 60%", scrub: 1 },
  });

  tl.to(wire, { strokeDashoffset: 0, duration: 0.2, stagger: 0.15 / Math.max(1, wire.length) }, 0);

  // HUD: horizon (0) → speed tape (1) → battery (2) → racing line (3) → reticle (4)
  [0, 1, 2, 3, 4].forEach((order, i) => {
    const at = 0.25 + i * 0.07;
    const draw = drawHud.filter((p) => hudOrder(p) === order);
    const fade = fadeHud.filter((p) => hudOrder(p) === order);
    if (draw.length) tl.to(draw, { strokeDashoffset: 0, duration: 0.12, stagger: order === 1 ? 0.02 : 0.01 }, at);
    if (fade.length) tl.to(fade, { opacity: 1, duration: 0.12 }, at);
  });

  // Callouts A→D, each 0.1 of the timeline
  callouts.forEach((c, i) => {
    const at = 0.4 + i * 0.1;
    const leader = c.querySelector("[data-callout-leader]");
    const dot = c.querySelector("[data-callout-dot]");
    const text = c.querySelector("[data-callout-text]");
    tl.fromTo(leader, { scaleX: 0 }, { scaleX: 1, duration: 0.05 }, at)
      .fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.04, ease: "back.out(2)" }, at)
      .fromTo(text, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.05, ease: "power2.out" }, at + 0.04);
  });
  badges.forEach((b, i) => {
    tl.fromTo(b, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.05, ease: "back.out(2)" }, 0.4 + i * 0.1);
  });

  const writeNums = () => {
    if (speed) speed.textContent = String(Math.round(nums.speed));
    if (soc) soc.textContent = String(Math.round(nums.soc));
  };
  writeNums();
  tl.to(nums, { speed: Number(speedFinal), soc: Number(socFinal), duration: 0.4, onUpdate: writeNums }, 0.6);
  if (stage) tl.fromTo(stage, { scale: 1 }, { scale: 1.04, duration: 0.4 }, 0.6);
  tl.set({}, {}, 1);

  // ---------------------------------------------------------- telemetry
  const tele = section.querySelector("[data-telemetry]");
  const values = q(section, "[data-telemetry-value]");
  const finals = values.map((v) => v.textContent ?? "");
  const numeric = values.map((v) => /^[\d.,]+$/.test((v.textContent ?? "").trim()));
  let jitter: gsap.core.Tween | null = null;
  const proxies = values.map(() => ({ v: 0 }));

  const write = (i: number, v: number) => {
    const d = Number(values[i].dataset.decimals ?? 0);
    values[i].textContent = formatNumber(v, d);
  };

  if (tele && values.length) {
    values.forEach((v, i) => {
      if (numeric[i]) write(i, 0);
    });
    const jitterTick = () => {
      values.forEach((v, i) => {
        if (!numeric[i]) return;
        const base = Number(v.dataset.value ?? 0);
        const d = Number(v.dataset.decimals ?? 0);
        const amp = d === 0 ? 1 : d === 1 ? 0.3 : 0.04;
        write(i, base + gsap.utils.random(-amp, amp, d === 0 ? 1 : Math.pow(10, -d)));
      });
      jitter = gsap.delayedCall(2.5, jitterTick);
    };
    const countIn = gsap.timeline({ paused: true, onComplete: () => (jitter = gsap.delayedCall(2.5, jitterTick)) });
    values.forEach((v, i) => {
      if (!numeric[i]) return;
      countIn.to(
        proxies[i],
        { v: Number(v.dataset.value ?? 0), duration: 1.4, ease: "expo.out", onUpdate: () => write(i, proxies[i].v) },
        i * 0.1,
      );
    });
    ScrollTrigger.create({
      trigger: tele,
      start: "top 90%",
      end: "bottom top",
      onEnter: () => countIn.play(),
      onToggle: (self) => {
        if (!countIn.progress() || countIn.progress() < 1) return;
        if (self.isActive) jitter?.resume();
        else jitter?.pause();
      },
    });
  }

  return () => {
    jitter?.kill();
    values.forEach((v, i) => (v.textContent = finals[i]));
    if (speed) speed.textContent = speedFinal;
    if (soc) soc.textContent = socFinal;
  };
}
