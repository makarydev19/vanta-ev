"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { springSnap } from "@/animations/motion";
import type { Cta, NavLink } from "@/types/content";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";
import { useActiveSection } from "@/lib/useActiveSection";

type Props = {
  links: NavLink[];
  mobileLinks: NavLink[];
  cta: Cta;
  modelLabel: string;
};

/**
 * Fixed header (§3.0). Gains a blurred background after 80px of scroll.
 * Hooks: [data-site-header] (hide/show on scroll direction),
 * [data-scrolled], nav links [data-nav-link] with aria-current.
 */
export function SiteHeader({ links, mobileLinks, cta, modelLabel }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(links.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => menuBtn.current?.focus());
  }, []);

  return (
    <>
      <header
        data-site-header=""
        data-scrolled={scrolled ? "true" : "false"}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-[400ms] ease-soft ${
          scrolled ? "border-line bg-void/72 backdrop-blur-[12px]" : "border-transparent bg-transparent"
        }`}
      >
        <div className="container-v flex h-[var(--header-h)] items-center justify-between gap-6">
          <a href="#top" className="display text-[18px] tracking-[0.32em] text-white" aria-label="VANTA — back to top">
            VANTA
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-10">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={l.href}
                    data-nav-link={l.id}
                    aria-current={active === l.id ? "true" : undefined}
                    className="link-underline text-sm font-medium text-mute transition-colors duration-200 hover:text-white aria-[current=true]:text-white"
                  >
                    {l.label}
                    {active === l.id && (
                      <motion.span
                        aria-hidden="true"
                        layoutId="nav-underline"
                        transition={springSnap}
                        className="absolute inset-x-0 -bottom-1 h-px bg-cyan"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <span className="mono text-mute">{modelLabel}</span>
            <Button variant="outline" size="sm" href={cta.href} magnetic>
              {cta.label}
            </Button>
          </div>

          <button
            ref={menuBtn}
            type="button"
            className="-mr-3 inline-flex min-h-11 min-w-11 items-center justify-center px-3 text-sm font-medium text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} links={mobileLinks} cta={cta} />
    </>
  );
}
