"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Calendar } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useQuickOrder } from "@/components/public/QuickOrderModal";

interface NavbarProps {
  brandName: string;
  brandSubtitle?: string;
}

const NAV_LINKS = [
  { href: "/#about", sectionId: "about", label: "درباره من" },
  { href: "/#services", sectionId: "services", label: "خدمات" },
  { href: "/#portfolio", sectionId: "portfolio", label: "نمونه‌کارها" },
  { href: "/#journey", sectionId: "journey", label: "فرآیند همکاری" },
  { href: "/#blog", sectionId: "blog", label: "وبلاگ", routePrefix: "/blog" },
];

export function Navbar({
  brandName,
  brandSubtitle = "توسعه‌دهنده ارشد موبایل و وب",
}: NavbarProps) {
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
    <header className="sticky top-0 z-40 pt-3 sm:pt-5 px-3 sm:px-5 pointer-events-none">
      <div
        className={`pointer-events-auto relative z-40 mx-auto max-w-[1380px] rounded-full bg-white/95 backdrop-blur-md border border-[#E7DDD2] px-3 sm:px-5 py-2.5 min-h-16 flex items-center justify-between gap-3 lg:gap-4 transition-shadow duration-200 ${
          scrolled
            ? "shadow-[0_12px_36px_rgba(28,25,23,0.1)]"
            : "shadow-[0_8px_30px_rgba(28,25,23,0.04)]"
        }`}
      >
        {/* Start (Right in RTL) — Brand */}
        <Link
          href="/"
          onClick={closeDrawer}
          className="inline-flex items-center gap-3 group shrink-0 min-w-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          <span
            aria-hidden="true"
            dir="ltr"
            className="w-11 h-11 rounded-full bg-[#111827] text-white font-bold flex items-center justify-center text-sm shrink-0 group-hover:bg-[#E54D32] transition-colors duration-200"
          >
            S.D
          </span>
          <div className="flex flex-col leading-tight min-w-0">
            <span className="font-bold text-sm text-[#111827] truncate">
              {brandName}
            </span>
            <span className="text-xs text-[#6B7280] hidden sm:block">
              {brandSubtitle}
            </span>
          </div>
        </Link>

        {/* Center Navigation Links */}
        <nav aria-label="منوی اصلی" className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <Link
                key={item.sectionId}
                href={getHref(item)}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleNavClick(e, item)}
                className={`px-3 lg:px-3.5 py-2 min-h-[44px] inline-flex items-center rounded-full text-xs lg:text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32] ${
                  isActive
                    ? "bg-[#F6EFE6] text-[#111827]"
                    : "text-[#4B5563] hover:text-[#111827] hover:bg-[#F6EFE6]/70"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* End (Left in RTL) — Primary CTA Button */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            onClick={() => openOrderModal()}
            className={`hidden sm:inline-flex items-center justify-center gap-2 rounded-full font-medium text-xs lg:text-sm px-5 py-2.5 min-h-[44px] whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
              activeSection === "contact"
                ? "bg-[#111827] text-white"
                : "bg-[#D13E24] hover:bg-[#B8321B] active:bg-[#9E2815] text-white shadow-[0_8px_20px_rgba(229,77,50,0.22)]"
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
            className="md:hidden h-11 w-11 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full bg-[#FAF6F0] border border-[#E7DDD2] text-[#111827] hover:border-[#D6CFC4] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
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
              className="pointer-events-auto md:hidden fixed inset-0 z-30 bg-[#111827]/25 backdrop-blur-xs"
            />

            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto relative z-40 md:hidden mx-auto max-w-[1380px] mt-2 rounded-3xl bg-white border border-[#E7DDD2] shadow-xl overflow-hidden"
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
                      className={`px-4 py-3 min-h-[44px] flex items-center rounded-2xl text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32] ${
                        isActive
                          ? "bg-[#F6EFE6] text-[#111827]"
                          : "text-[#111827] hover:bg-[#F6EFE6]/70"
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
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D13E24] hover:bg-[#B8321B] text-white font-bold text-sm px-4 py-3 min-h-[44px] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827]"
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
