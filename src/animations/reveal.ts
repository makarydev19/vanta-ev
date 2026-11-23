import { gsap, SplitText } from "./gsap";
import { formatNumber, pad as padNum } from "@/lib/format";

type Exclude = (el: Element) => boolean;
const none: Exclude = () => false;

const q = <T extends Element = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T>(sel)) as T[];

/**
 * Generic reveal (§5.0): `[data-reveal]` rises 32px + fades in once at
 * "top 85%". Children of `[data-reveal-stagger]` containers stagger 0.08.
 * Uses gsap.from with immediateRender, so the hidden start state only exists
 * while this context is alive — reverting the context restores the markup.
 */
export function revealIn(root: ParentNode, exclude: Exclude = none, stagger = 0.08) {
  const handled = new Set<Element>();
  q(root, "[data-reveal-stagger]").forEach((group) => {
    if (exclude(group)) return;
    const items = Array.from(group.children).filter(
      (c) => !exclude(c) && c.getAttribute("aria-hidden") !== "true",
    );
    items.forEach((c) => {
      handled.add(c);
      q(c, "[data-reveal]").forEach((n) => handled.add(n));
    });
    if (!items.length) return;
    gsap.from(items, {
      y: 32,
      opacity: 0,
      duration: 0.9,
      stagger,
      scrollTrigger: { trigger: group, start: "top 85%", once: true },
    });
  });
  q(root, "[data-reveal]").forEach((el) => {
    if (handled.has(el) || exclude(el)) return;
    gsap.from(el, {
      y: 32,
      opacity: 0,
      duration: 0.9,
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  });
}

/**
 * Headline split (§5.0): SplitText lines/words/chars with line masks; chars
 * rise from yPercent 110. autoSplit re-splits after font load / resize and
 * onSplit returns the tween so SplitText can keep its progress.
 * aria "auto": aria-label on the heading, aria-hidden on the split spans.
 */
export function splitReveal(
  el: HTMLElement,
  vars: { trigger?: gsap.DOMTarget; start?: string; stagger?: number; duration?: number; delay?: number } = {},
  scroll: ScrollTrigger.Vars | false = {},
) {
  return SplitText.create(el, {
    type: "lines,words,chars",
    mask: "lines",
    aria: "auto",
    autoSplit: true,
    linesClass: "split-line",
    onSplit(self) {
      return gsap.from(self.chars, {
        yPercent: 110,
        duration: vars.duration ?? 1.2,
        stagger: vars.stagger ?? 0.03,
        delay: vars.delay ?? 0,
        ease: "expo.out",
        scrollTrigger:
          scroll === false
            ? undefined
            : { trigger: vars.trigger ?? el, start: vars.start ?? "top 80%", once: true, ...scroll },
      });
    },
  });
}

export function splitAll(root: ParentNode, exclude: Exclude = none) {
  q(root, "[data-split]").forEach((el) => {
    if (!exclude(el)) splitReveal(el);
  });
}

/** Format a counter value like SpecCounter does on the server */
export function counterText(v: number, decimals: number, pad?: number) {
  return pad ? padNum(v, pad) : formatNumber(v, decimals);
}

/**
 * Counter (§5.3): proxy tween from data-from → data-value, writing the
 * aria-hidden [data-counter-value] text (a ghost copy keeps the width).
 * Returns a cleanup that restores the final value text.
 */
export function counter(el: HTMLElement, opts: { duration?: number; delay?: number; trigger?: Element; start?: string } = {}) {
  const valueEl = el.querySelector<HTMLElement>("[data-counter-value]");
  if (!valueEl) return () => {};
  const to = Number(el.dataset.value ?? 0);
  const from = Number(el.dataset.from ?? 0);
  const decimals = Number(el.dataset.decimals ?? 0);
  const padTo = el.dataset.pad ? Number(el.dataset.pad) : undefined;
  const finalText = counterText(to, decimals, padTo);
  const unit = el.querySelector<HTMLElement>("[data-counter-unit]");
  const proxy = { v: from };
  let last = "";
  const write = () => {
    const t = counterText(padTo ? Math.round(proxy.v) : proxy.v, decimals, padTo);
    if (t !== last) valueEl.textContent = last = t;
  };
  write();
  gsap.to(proxy, {
    v: to,
    duration: opts.duration ?? 1.8,
    delay: opts.delay ?? 0,
    ease: "expo.out",
    onUpdate: write,
    onComplete() {
      valueEl.textContent = finalText;
      if (unit) {
        unit.classList.add("is-settled");
        gsap.delayedCall(0.7, () => unit.classList.remove("is-settled"));
      }
    },
    scrollTrigger: { trigger: opts.trigger ?? el, start: opts.start ?? "top 80%", once: true },
  });
  return () => {
    valueEl.textContent = finalText;
    unit?.classList.remove("is-settled");
  };
}

/** Prepare a pathLength=1 path for dashoffset draw-in (start hidden) */
export function drawable(paths: Element[] | NodeListOf<Element>) {
  gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
}

export { q };
