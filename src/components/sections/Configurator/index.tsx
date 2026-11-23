"use client";

import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ConfiguratorContent, Option } from "@/types/content";
import { scrollToTarget } from "@/animations/LenisProvider";
import { springSnap } from "@/animations/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatPrice } from "@/lib/format";
import { useConfigSummary } from "@/lib/config-context";
import { ConfigStage } from "./ConfigStage";
import { OptionGroup } from "./OptionGroup";
import { PriceSummary } from "./PriceSummary";

type GroupKey = "exterior" | "wheels" | "interior";
type Selection = Record<GroupKey, string>;
type State = Selection & { last: GroupKey | null };
type Action = { type: "set"; group: GroupKey; id: string } | { type: "reset" } | { type: "hydrate"; state: Selection };

const STORAGE_KEY = "vanta-config";
const GROUP_LABEL: Record<GroupKey, string> = { exterior: "Exterior", wheels: "Wheels", interior: "Interior" };

function reducer(state: State, action: Action, initial: State): State {
  switch (action.type) {
    case "set":
      return { ...state, [action.group]: action.id, last: action.group };
    case "reset":
      return initial;
    case "hydrate":
      return { ...action.state, last: null };
  }
}

/**
 * Configurator (§3.6). useReducer state persisted to sessionStorage
 * ("vanta-config"); "Reserve this build" writes a summary into ConfigContext
 * and moves to #reserve.
 * Hooks: [data-config-reserve], [data-sticky-bar][data-visible],
 * [data-config-live] (polite live region), plus child hooks.
 */
export function Configurator({ content }: { content: ConfiguratorContent }) {
  const { options, basePrice } = content;
  const initial = useMemo<State>(
    () => ({
      exterior: options.exterior[0].id,
      wheels: options.wheels[0].id,
      interior: options.interior[0].id,
      last: null,
    }),
    [options],
  );
  const [state, dispatch] = useReducer((s: State, a: Action) => reducer(s, a, initial), initial);
  const [announcement, setAnnouncement] = useState("");
  const [barVisible, setBarVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const hydrated = useRef(false);
  const { setSummary } = useConfigSummary();

  const paint = options.exterior.find((o) => o.id === state.exterior) ?? options.exterior[0];
  const wheel = options.wheels.find((o) => o.id === state.wheels) ?? options.wheels[0];
  const trim = options.interior.find((o) => o.id === state.interior) ?? options.interior[0];
  const selected: { group: string; option: Option }[] = [
    { group: GROUP_LABEL.exterior, option: paint },
    { group: GROUP_LABEL.wheels, option: wheel },
    { group: GROUP_LABEL.interior, option: trim },
  ];
  const total = basePrice + paint.price + wheel.price + trim.price;

  // Restore from sessionStorage after mount (keeps SSR markup deterministic)
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<Selection>;
        const valid =
          options.exterior.some((o) => o.id === saved.exterior) &&
          options.wheels.some((o) => o.id === saved.wheels) &&
          options.interior.some((o) => o.id === saved.interior);
        if (valid) dispatch({ type: "hydrate", state: saved as Selection });
      }
    } catch {
      /* storage unavailable */
    }
    hydrated.current = true;
  }, [options]);

  // Persist
  useEffect(() => {
    if (!hydrated.current) return;
    try {
      const { exterior, wheels, interior } = state;
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ exterior, wheels, interior }));
    } catch {
      /* storage unavailable */
    }
  }, [state]);

  // Debounced live announcement (300ms)
  useEffect(() => {
    const group = state.last;
    if (!group) return;
    const name = group === "exterior" ? paint.name : group === "wheels" ? wheel.name : trim.name;
    const t = window.setTimeout(() => {
      setAnnouncement(`${GROUP_LABEL[group]} set to ${name}. Total ${formatPrice(total)}.`);
    }, 300);
    return () => window.clearTimeout(t);
  }, [state.last, paint.name, wheel.name, trim.name, total]);

  // Mobile sticky bar visibility
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    // Visible while the section overlaps the middle 60% of the viewport. (A 0.2 threshold
    // never re-fired on the way out, because isIntersecting stays true at ratio 0.19.)
    const io = new IntersectionObserver(([entry]) => setBarVisible(entry.isIntersecting), {
      rootMargin: "-20% 0px -20% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const set = (group: GroupKey) => (id: string) => dispatch({ type: "set", group, id });

  const reserve = () => {
    setSummary(`UMBRA — ${paint.name} / ${wheel.name} / ${trim.name} — ${formatPrice(total)}`);
    const target = document.getElementById("reserve");
    if (target) scrollToTarget(target);
    window.setTimeout(() => document.getElementById("reserve-name")?.focus({ preventScroll: true }), 50);
  };

  const reset = () => {
    dispatch({ type: "reset" });
    setAnnouncement(`Configuration reset. Total ${formatPrice(basePrice)}.`);
  };

  return (
    <section
      ref={sectionRef}
      id="configure"
      aria-labelledby="configure-title"
      data-configurator=""
      className="section-y relative bg-graphite"
    >
      <div className="container-v">
        <SectionHeader index={content.index} label={content.label} title={content.title} titleId="configure-title" />

        <div className="grid-v mt-12 gap-y-10 lg:mt-16">
          <div className="col-span-full lg:col-span-8">
            <div className="lg:sticky lg:top-24">
              <ConfigStage paint={paint} wheel={wheel} view={content.view} />
            </div>
          </div>

          <div className="col-span-full lg:col-span-4 lg:col-start-9">
            <div className="flex flex-col gap-8 lg:sticky lg:top-24" data-config-panel="">
              <OptionGroup
                legend={GROUP_LABEL.exterior}
                name="exterior"
                options={options.exterior}
                value={state.exterior}
                onChange={set("exterior")}
                kind="swatch"
                layoutId="paint-ring"
              />
              <OptionGroup
                legend={GROUP_LABEL.wheels}
                name="wheels"
                options={options.wheels}
                value={state.wheels}
                onChange={set("wheels")}
                kind="tile"
                layoutId="wheel-indicator"
              />
              <OptionGroup
                legend={GROUP_LABEL.interior}
                name="interior"
                options={options.interior}
                value={state.interior}
                onChange={set("interior")}
                kind="tile"
                layoutId="interior-indicator"
              />
              <PriceSummary
                model={content.model}
                base={basePrice}
                selected={selected}
                total={total}
                depositNote={content.depositNote}
                cta={content.cta}
                resetLabel={content.reset}
                onReserve={reserve}
                onReset={reset}
              />
            </div>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite" data-config-live="">
        {announcement}
      </p>

      {/* Mobile sticky total bar */}
      <AnimatePresence>
      {barVisible && (
      <motion.div
        key="sticky-bar"
        data-sticky-bar=""
        data-visible="true"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={springSnap}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-void/90 backdrop-blur-[12px] lg:hidden"
      >
        <div className="container-v flex h-14 items-center justify-between gap-4">
          <p className="m-0 text-small text-silver">
            Total <span className="tabular font-medium text-white">{formatPrice(total)}</span>
          </p>
          <button
            type="button"
            onClick={reserve}
            className="inline-flex h-10 min-w-11 items-center rounded-pill bg-cyan px-5 text-sm font-medium text-void focus-visible:outline-white"
          >
            Reserve
          </button>
        </div>
      </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
}
