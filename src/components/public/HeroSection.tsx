"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Send, FolderKanban, ShieldCheck, Zap, Code2, Award } from "lucide-react";
import type { SiteSettings } from "@prisma/client";
import { useQuickOrder } from "@/components/public/QuickOrderModal";

interface HeroSectionProps {
  settings: SiteSettings;
}

const TRUST_ITEMS = [
  { icon: ShieldCheck, title: "همکاری مستقیم", subtitle: "بدون مدیر فروش و واسطه" },
  { icon: Zap, title: "تحویل هفتگی", subtitle: "تست نسخه واقعی هر هفته" },
  { icon: Code2, title: "مالکیت ۱۰۰٪ کد", subtitle: "تحویل کامل مخزن و پنل" },
  { icon: Award, title: "۱۰+ سال تجربه", subtitle: "موبایل و وب اختصاصی" },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ settings }: HeroSectionProps) {
  const { openOrderModal } = useQuickOrder();
  const prefersReducedMotion = useReducedMotion();
  const portraitSrc = settings.heroImageUrl || "/images/founder-brand.jpg";

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      className="relative warm-hero-bg overflow-x-clip border-b border-[#E7DDD2] -mt-[76px] sm:-mt-[84px] pt-[96px] sm:pt-[116px] pb-10 sm:pb-12"
    >
      {/* Static Lightweight Architectural Corner Rings (No Continuous GPU Thrash) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          className="absolute -top-24 -right-24 w-[420px] h-[420px] text-[#E2CAB9]/65"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="110" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="155" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="195" stroke="currentColor" strokeWidth="1" />
        </svg>

        <svg
          className="absolute -bottom-28 -left-24 w-[440px] h-[440px] text-[#E2CAB9]/60"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Right Column (RTL Start): Direct Solo Positioning synced with CMS */}
          <div className="lg:col-span-7 space-y-5 min-w-0 text-center lg:text-right">
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: EASE_OUT }}
              className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#1C1917] leading-[1.35] text-balance"
            >
              {settings.headline}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.06, ease: EASE_OUT }}
              className="text-[15px] sm:text-base text-[#57534E] leading-[1.85] max-w-2xl mx-auto lg:mx-0 text-pretty"
            >
              {settings.shortBio}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.12, ease: EASE_OUT }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1"
            >
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => openOrderModal()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C24927] hover:bg-[#A93C1E] active:bg-[#933217] text-white font-bold text-sm px-6 py-3 min-h-[48px] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0]"
              >
                <Send className="h-4 w-4 shrink-0" />
                <span>ثبت سفارش و مشاوره مستقیم</span>
              </motion.button>

              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              >
                <Link
                  href="#portfolio"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white hover:bg-[#FCFAF7] border border-[#E7DDD2] hover:border-[#B84321]/50 text-[#1C1917] font-bold text-sm px-6 py-3 min-h-[48px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                >
                  <FolderKanban className="h-4 w-4 text-[#B84321] shrink-0" />
                  <span>مشاهده نمونه‌کارها</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Left Column (RTL End): Interactive 3D-Tilt Solo Founder Portrait Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.48, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              style={{ perspective: 1100 }}
              className="w-full max-w-[320px] sm:max-w-[350px]"
            >
              <motion.figure
                style={
                  prefersReducedMotion
                    ? undefined
                    : { rotateX, rotateY, transformStyle: "preserve-3d" }
                }
                className="rounded-3xl bg-white border border-[#E7DDD2] overflow-hidden shadow-[0_20px_48px_-22px_rgba(28,25,23,0.16)]"
              >
                <div className="aspect-[4/5] w-full bg-[#F6EFE6] overflow-hidden">
                  <img
                    src={portraitSrc}
                    alt={settings.brandName}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-5 py-4 border-t border-[#E7DDD2] bg-[#FCFAF7] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#1C1917] truncate">
                      {settings.brandName}
                    </div>
                    <div className="text-xs text-[#57534E] mt-0.5 truncate">
                      توسعه‌دهنده ارشد موبایل و وب
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#0F766E] shrink-0">
                    همکاری مستقیم
                  </span>
                </figcaption>
              </motion.figure>
            </div>
          </motion.div>
        </div>

        {/* Clean 4-Item Solo Craft Bar (Crisp Fast Entrance) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.16, ease: EASE_OUT }}
          className="rounded-3xl bg-white border border-[#E7DDD2] px-5 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-x-reverse divide-[#E7DDD2]"
        >
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center justify-start lg:justify-center gap-3 lg:px-4"
              >
                <span className="h-10 w-10 rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] text-[#C24927] flex items-center justify-center shrink-0">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="leading-tight min-w-0">
                  <div className="text-sm font-bold text-[#1C1917] tabular-nums truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#57534E] mt-1 truncate">
                    {item.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Scroll Indicator */}
        <div className="flex justify-center">
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#57534E] hover:text-[#C24927] transition-colors duration-200 min-h-[44px] px-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            <span
              aria-hidden="true"
              className="h-6 w-3.5 rounded-full border border-[#A8A095] flex justify-center pt-1"
            >
              <motion.span
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, 6, 0], opacity: [1, 0.35, 1] }
                }
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-1.5 w-1 rounded-full bg-[#C24927]"
              />
            </span>
            <span>آشنایی بیشتر و خدمات</span>
          </a>
        </div>
      </div>
    </section>
  );
}
