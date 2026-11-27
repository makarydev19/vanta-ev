"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { getLenis } from "@/animations/LenisProvider";
import { easeOut } from "@/animations/motion";
import type { Cta, NavLink } from "@/types/content";
import { Button } from "@/components/ui/Button";
import { pad } from "@/lib/format";

type Props = {
  open: boolean;
  onClose(): void;
  links: NavLink[];
  cta: Cta;
};

/**
 * Full-screen menu dialog (<1024px). Focus trapped, Esc closes, body scroll
 * locked; focus return is handled by SiteHeader.
 * Hooks: [data-mobile-menu][data-open], [data-menu-link] (stagger in).
 */
export function MobileMenu({ open, onClose, links, cta }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = ref.current;
    if (!root) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    getLenis()?.stop();
    const focusables = () =>
      Array.from(root.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
      getLenis()?.start();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: easeOut }}
      ref={ref}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      data-mobile-menu=""
      data-open={open ? "true" : "false"}
      // Short (landscape) screens: the panel scrolls natively while the page is locked and Lenis stopped.
      data-lenis-prevent=""
      className="fixed inset-0 z-[70] flex flex-col overflow-y-auto overscroll-contain bg-void lg:hidden"
    >
      <div className="container-v flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <a href="#top" onClick={onClose} className="display text-[18px] tracking-[0.32em] text-white">
          VANTA
        </a>
        <button
          type="button"
          onClick={onClose}
          className="-mr-3 inline-flex min-h-11 min-w-11 items-center justify-center px-3 text-sm font-medium text-white"
        >
          Close
        </button>
      </div>
      <nav aria-label="Mobile" className="container-v flex flex-1 flex-col justify-center">
        <ul className="flex flex-col gap-5">
          {links.map((l, i) => (
            <motion.li
              key={l.id}
              data-menu-link=""
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.08 + i * 0.06 }}
            >
              <a href={l.href} onClick={onClose} className="group flex items-baseline gap-4 py-1">
                <span className="mono text-mute">{pad(i + 1, 2)}</span>
                <span className="display text-h2 text-white transition-colors group-hover:text-cyan">{l.label}</span>
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>
      <div className="container-v pb-8">
        <Button variant="primary" href={cta.href} onClick={onClose} fullWidth>
          {cta.label}
        </Button>
      </div>
    </motion.div>
  );
}
