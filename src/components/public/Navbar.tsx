"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Calendar } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useQuickOrder } from "@/components/public/QuickOrderModal";

interface NavbarProps {
  brandName: string;
}

const NAV_LINKS = [
  { href: "/#about", sectionId: "about", label: "درباره من" },
  { href: "/#services", sectionId: "services", label: "خدمات" },
  { href: "/#portfolio", sectionId: "portfolio", label: "نمونه‌کارها" },
  { href: "/#journey", sectionId: "journey", label: "فرآیند همکاری" },
  { href: "/#blog", sectionId: "blog", label: "وبلاگ", routePrefix: "/blog" },
];

export function Navbar({ brandName }: NavbarProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { openOrderModal } = useQuickOrder();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>("");
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = React.useRef<HTMLAnchorElement>(null);

  const isHome = pathname === "/";

  React.useEffect(() => {
    if (!isHome) {
      if (pathname.startsWith("/blog")) {
        setActiveSection("blog");
      } else if (pathname.startsWith("/portfolio")) {
        setActiveSection("portfolio");
      } else {
        setActiveSection("");
      }
      return;
    }

    const sectionIds = ["about", "services", "portfolio", "journey", "blog", "contact"];
    let rafId = 0;

    const measureScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextScrolled = y > 16;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (y < 200) {
        setActiveSection((prev) => (prev === "" ? prev : ""));
        return;
      }

      const probeY = 140;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) {
          current = id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(measureScroll);
    };

    measureScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome, pathname]);

  React.useEffect(() => {
    if (isHome) return;
    let rafId = 0;
    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const next = window.scrollY > 16;
        setScrolled((prev) => (prev === next ? prev : next));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  React.useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      firstMobileLinkRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const closeDrawer = () => setOpen(false);

  const getHref = (item: (typeof NAV_LINKS)[number]) => {
    if (!isHome && item.routePrefix) return item.routePrefix;
    return item.href;
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof NAV_LINKS)[number]
  ) => {
    const wasOpen = open;
    setOpen(false);
    if (isHome) {
      e.preventDefault();
      if (wasOpen) {
        document.body.style.overflow = "";
      }
      window.requestAnimationFrame(() => {
        const target = document.getElementById(item.sectionId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", `#${item.sectionId}`);
        }
      });
    }
  };

  return (
    <header className="sticky top-0 z-40 pt-3 sm:pt-5 px-4 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto relative z-40 mx-auto max-w-6xl rounded-full bg-white/95 border border-[#E7DDD2] px-3 sm:px-5 h-16 flex items-center justify-between gap-3 lg:gap-4 transition-shadow duration-200 ${
          scrolled
            ? "shadow-[0_14px_34px_-18px_rgba(28,25,23,0.16)]"
            : "shadow-[0_10px_28px_-18px_rgba(28,25,23,0.08)]"
        }`}
      >
        {/* Brand (RTL Start) */}
        <Link
          href="/"
          onClick={closeDrawer}
          className="inline-flex items-center gap-3 group shrink-0 min-w-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          <span
            aria-hidden="true"
            dir="ltr"
            className="h-11 w-11 rounded-full bg-[#1C1917] text-[#FAF6F0] flex items-center justify-center text-sm font-extrabold shrink-0 group-hover:bg-[#C24927] transition-colors duration-200"
          >
            S.D
          </span>
          <div className="flex flex-col leading-tight min-w-0">
            <span className="font-bold text-sm text-[#1C1917] truncate">
              {brandName}
            </span>
            <span className="text-xs text-[#57534E] hidden sm:block">
              توسعه‌دهنده ارشد موبایل و وب
            </span>
          </div>
        </Link>

        {/* Center Links (Desktop) */}
        <nav aria-label="منوی اصلی" className="hidden md:flex items-center gap-0.5 lg:gap-1.5">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <Link
                key={item.sectionId}
                href={getHref(item)}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleNavClick(e, item)}
                className={`px-3 lg:px-3.5 py-2 min-h-[44px] inline-flex items-center rounded-full text-xs lg:text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] ${
                  isActive
                    ? "bg-[#F6EFE6] text-[#1C1917]"
                    : "text-[#57534E] hover:text-[#1C1917] hover:bg-[#F6EFE6]/70"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Button & Mobile Toggle (RTL End) */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            onClick={() => openOrderModal()}
            className={`hidden sm:inline-flex items-center justify-center gap-2 rounded-full font-bold text-xs lg:text-[13px] px-4 py-2 min-h-[44px] whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
              activeSection === "contact"
                ? "bg-[#1C1917] text-white"
                : "bg-[#C24927] hover:bg-[#A93C1E] active:bg-[#933217] text-white"
            }`}
          >
            <Calendar className="h-4 w-4 shrink-0" />
            <span>ثبت سفارش پروژه</span>
          </motion.button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            className="md:hidden h-11 w-11 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full bg-[#FAF6F0] border border-[#E7DDD2] text-[#1C1917] hover:border-[#D6CFC4] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={closeDrawer}
              className="pointer-events-auto md:hidden fixed inset-0 z-30 bg-[#1C1917]/30"
            />

            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto relative z-40 md:hidden mx-auto max-w-6xl mt-2 rounded-3xl bg-white border border-[#E7DDD2] shadow-xl overflow-hidden"
            >
              <nav
                className="px-4 py-4 flex flex-col gap-1.5"
                aria-label="منوی موبایل"
              >
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeSection === item.sectionId;
                  return (
                    <Link
                      key={item.sectionId}
                      ref={idx === 0 ? firstMobileLinkRef : undefined}
                      href={getHref(item)}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(e) => handleNavClick(e, item)}
                      className={`px-4 py-3 min-h-[44px] flex items-center rounded-2xl text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] ${
                        isActive
                          ? "bg-[#F6EFE6] text-[#1C1917]"
                          : "text-[#1C1917] hover:bg-[#F6EFE6]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    openOrderModal();
                  }}
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C24927] hover:bg-[#A93C1E] text-white font-bold text-sm px-4 py-3 min-h-[44px] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                >
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>ثبت سفارش پروژه</span>
                </button>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
