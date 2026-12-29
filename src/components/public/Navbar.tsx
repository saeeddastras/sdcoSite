"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Calendar } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useQuickOrder } from "@/components/public/QuickOrderModal";

interface NavbarProps {
  brandName: string;
}

const NAV_LINKS = [
  { href: "/#services", sectionId: "services", label: "خدمات" },
  { href: "/#journey", sectionId: "journey", label: "راهکارها" },
  { href: "/#portfolio", sectionId: "portfolio", label: "پروژه‌ها" },
  { href: "/#blog", sectionId: "blog", label: "وبلاگ" },
];

export function Navbar({ brandName }: NavbarProps) {
  const { openOrderModal } = useQuickOrder();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>("");
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (y < 160) {
        setActiveSection("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const ids = ["services", "portfolio", "journey", "faq", "blog", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveSection("");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === "faq" ? "journey" : id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 pt-3 sm:pt-5 px-4 sm:px-6 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto mx-auto max-w-6xl rounded-full bg-white/90 backdrop-blur-xl border border-[#EDE5DC] px-3 sm:px-5 h-16 flex items-center justify-between gap-4 transition-shadow duration-200 ${
          scrolled
            ? "shadow-[0_18px_42px_-16px_rgba(28,25,23,0.18)]"
            : "shadow-[0_14px_38px_-18px_rgba(28,25,23,0.12)]"
        }`}
      >
        {/* Brand (RTL Start) */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 group shrink-0 min-w-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          <span
            aria-hidden="true"
            dir="ltr"
            className="h-11 w-11 rounded-full bg-[#1C1917] text-[#FAF8F5] flex items-center justify-center text-sm font-extrabold shrink-0 group-hover:bg-[#C24927] transition-colors duration-200"
          >
            S.D
          </span>
          <div className="flex flex-col leading-tight min-w-0">
            <span className="font-bold text-xs sm:text-sm text-[#1C1917] truncate">
              {brandName}
            </span>
            <span className="text-[11px] text-[#57534E] hidden sm:block">
              استودیو معماری و توسعه نرم‌افزار
            </span>
          </div>
        </Link>

        {/* Center Links (Desktop) */}
        <nav aria-label="منوی اصلی" className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`px-3.5 py-2 min-h-[44px] inline-flex items-center rounded-full text-xs sm:text-[13px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] ${
                  isActive
                    ? "bg-[#F6EFE7] text-[#1C1917]"
                    : "text-[#57534E] hover:text-[#1C1917] hover:bg-[#F6EFE7]/70"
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
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openOrderModal()}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-[#C24927] hover:bg-[#A93C1E] active:bg-[#933217] text-white font-bold text-xs sm:text-[13px] px-4 py-2 min-h-[44px] shadow-[0_8px_22px_-6px_rgba(194,73,39,0.45)] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            <Calendar className="h-4 w-4 shrink-0" />
            <span>درخواست مشاوره</span>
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
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto md:hidden mx-auto max-w-6xl mt-2 rounded-3xl bg-white/95 backdrop-blur-xl border border-[#EDE5DC] shadow-xl overflow-hidden"
          >
            <nav
              className="px-4 py-4 flex flex-col gap-1.5"
              aria-label="منوی موبایل"
            >
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setOpen(false)}
                    className={`px-4 py-3 min-h-[44px] flex items-center rounded-2xl text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] ${
                      isActive
                        ? "bg-[#F6EFE7] text-[#1C1917]"
                        : "text-[#1C1917] hover:bg-[#F6EFE7]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openOrderModal();
                }}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C24927] hover:bg-[#A93C1E] text-white font-bold text-sm px-4 py-3 min-h-[44px] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
              >
                <Calendar className="h-4 w-4 shrink-0" />
                <span>درخواست مشاوره</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
