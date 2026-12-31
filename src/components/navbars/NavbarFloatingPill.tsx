"use client";

import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import SmartLink from "@/components/kit/SmartLink";

type NavItem = { name: string; href: string };

interface NavbarFloatingPillProps {
  brand: string;
  logoSrc?: string;
  navItems: NavItem[];
  cta?: { text: string; href: string };
  menuText?: string;
  closeText?: string;
  introDelay?: number;
}

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;
const variantSpring = { type: "spring", bounce: 0, duration: 0.8 } as const;

const NavbarFloatingPill = ({ brand, logoSrc, navItems, cta, menuText = "Menu", closeText = "Close", introDelay = 0 }: NavbarFloatingPillProps) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useMenuDialog(open, panelRef, () => setOpen(false));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isActive = (href: string) => {
    if (!href.startsWith("/")) return false;
    const base = href.split("#")[0] || "/";
    return base === "/" ? pathname === "/" : pathname === base || pathname.startsWith(`${base}/`);
  };

  const solid = scrolled || open;

  return (
    <motion.nav
      aria-label="Main"
      initial={reduce ? false : { opacity: 0, y: -80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, delay: introDelay }}
      className="fixed inset-x-0 top-[0.75rem] z-[60]"
    >
      <div
        className={`relative mx-auto w-[var(--container)] rounded-[var(--radius-card)] transition-colors duration-700 ${solid ? "bg-[color-mix(in_srgb,var(--card)_92%,transparent)] text-card-foreground shadow-[0_1rem_2.5rem_-1.25rem_color-mix(in_srgb,var(--deep)_22%,transparent)] backdrop-blur-[12px]" : "bg-transparent text-foreground"}`}
      >
        <div className="flex h-[3.5rem] items-center justify-between gap-3 pl-[0.875rem] pr-[0.375rem] sm:h-[3.75rem] lg:gap-4 lg:pl-[1.25rem] lg:pr-[0.625rem]">
          <SmartLink href="/" aria-label={brand} className="flex min-h-[44px] min-w-0 shrink-0 items-center">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-[1.875rem] w-auto max-w-[38vw] object-contain sm:h-[2rem] lg:max-w-[10rem]" />
            ) : (
              <p className="truncate font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-none tracking-[var(--heading-tracking)] pb-[0.2em] -mb-[0.2em]">{brand}</p>
            )}
          </SmartLink>

          <div className="hidden min-w-0 items-center gap-[clamp(0.5rem,1.4vw,1.75rem)] lg:flex">
            {navItems.map((item, i) => {
              const active = isActive(item.href);
              return (
                <SmartLink
                  key={`${i}-${item.name}`}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[length:var(--text-label)] leading-[1.4] transition-all duration-300 ${active ? "bg-card text-foreground opacity-100 shadow-[0_1px_2px_color-mix(in_srgb,var(--deep)_10%,transparent)]" : "opacity-75 hover:opacity-100"}`}
                >
                  {item.name}
                </SmartLink>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-[0.5rem]">
            {cta && (
              <SmartLink href={cta.href} className="btn-secondary btn-nav btn-sm hidden lg:inline-flex">
                {cta.text}
              </SmartLink>
            )}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              className="relative flex size-[44px] items-center justify-center rounded-[0.75rem] text-current transition-colors duration-300 lg:hidden"
            >
              <div aria-hidden="true" className="relative h-[8px] w-[20px]">
                <motion.div
                  initial={false}
                  animate={open ? { top: "50%", y: "-50%", rotate: 45 } : { top: "0%", y: "0%", rotate: 0 }}
                  transition={variantSpring}
                  className="absolute left-0 h-[1.5px] w-full rounded-full bg-current"
                />
                <motion.div
                  initial={false}
                  animate={open ? { top: "50%", y: "-50%", rotate: -45 } : { top: "100%", y: "-100%", rotate: 0 }}
                  transition={variantSpring}
                  className="absolute left-0 h-[1.5px] w-full rounded-full bg-current"
                />
              </div>
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={menuText}
              data-lenis-prevent
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={reduce ? { duration: 0 } : variantSpring}
              className="overflow-hidden border-t border-border/70 lg:hidden"
            >
              <div className="flex max-h-[calc(100svh-5.5rem)] flex-col gap-5 overflow-y-auto px-4 pb-5 pt-3">
                <div className="flex flex-col">
                  {navItems.map((item, i) => {
                    const active = isActive(item.href);
                    return (
                      <motion.div
                        key={`${i}-${item.name}`}
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...spring, delay: 0.03 + i * 0.04 }}
                      >
                        <SmartLink
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`flex min-h-[48px] items-center justify-between border-b border-border/60 py-2 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.25] tracking-[var(--heading-tracking)] text-card-foreground transition-colors duration-200 last:border-b-0 [overflow-wrap:anywhere] ${active ? "opacity-100" : "opacity-80 hover:opacity-100"}`}
                        >
                          <span>{item.name}</span>
                          {active && <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />}
                        </SmartLink>
                      </motion.div>
                    );
                  })}
                </div>
                {cta && (
                  <SmartLink href={cta.href} onClick={() => setOpen(false)} className="btn-primary w-full justify-center">
                    {cta.text}
                  </SmartLink>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default NavbarFloatingPill;
