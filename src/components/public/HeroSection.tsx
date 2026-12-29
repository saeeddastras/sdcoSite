"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Send,
  Layers,
  Star,
  UserCheck,
  ShieldCheck,
  Zap,
  Headphones,
  Sparkles,
} from "lucide-react";
import type { SiteSettings } from "@prisma/client";
import { useQuickOrder } from "@/components/public/QuickOrderModal";

interface HeroSectionProps {
  settings: SiteSettings;
}

const TRUST_ITEMS = [
  { icon: ShieldCheck, title: "تضمین کیفیت", subtitle: "معماری استاندارد" },
  { icon: Zap, title: "تحویل به‌موقع", subtitle: "تعهد زمان‌بندی" },
  { icon: Headphones, title: "پشتیبانی مستمر", subtitle: "همراهی پس از لانچ" },
  { icon: Star, title: "۱۰+ سال تجربه", subtitle: "سازمانی و استارتاپ" },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ settings }: HeroSectionProps) {
  const { openOrderModal } = useQuickOrder();
  const portraitSrc = settings.heroImageUrl || "/images/founder-brand.jpg";

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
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
      className="relative warm-hero-bg overflow-x-clip border-b border-[#E7DDD2] -mt-[76px] sm:-mt-[84px] pt-[96px] sm:pt-[112px] pb-8"
    >
      {/* Subtle architectural concentric corner rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.svg
          animate={{ scale: [1, 1.03, 1], opacity: [0.42, 0.62, 0.42] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -right-24 w-[420px] h-[420px] text-[#E2CAB9]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="110" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="155" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="195" stroke="currentColor" strokeWidth="1" />
        </motion.svg>

        <motion.svg
          animate={{ scale: [1, 1.04, 1], opacity: [0.38, 0.58, 0.38] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-28 -left-24 w-[440px] h-[440px] text-[#E2CAB9]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1" />
        </motion.svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-10">
          {/* Right Column (RTL Start): Compact, Punchy, Iconic */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 min-w-0 text-center lg:text-right">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="flex justify-center lg:justify-start"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F6E4D8]/90 backdrop-blur-sm border border-[#ECCFBC] px-3.5 py-1 text-xs font-bold text-[#9A3412]">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C24927] opacity-70" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C24927]" />
                </span>
                <span>شریک فنی کسب‌وکارها</span>
              </span>
            </motion.div>

            {/* Refined Smaller Scale H1 */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
              className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#1C1917] leading-[1.35] text-balance"
            >
              <span className="text-[#C24927]">معماری سیستم،</span>{" "}
              طراحی وب و اپلیکیشن موبایل
            </motion.h1>

            {/* Studio Slogan */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.16, ease: EASE_OUT }}
              className="inline-flex items-center justify-center lg:justify-start gap-2 text-sm sm:text-[15px] font-semibold text-[#1C1917]"
            >
              <Sparkles className="h-4 w-4 text-[#C24927] shrink-0" />
              <span>ایده از شما، مهندسی دقیق و محصول ماندگار از ما</span>
            </motion.p>

            {/* Ultra-concise 1-line subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.22, ease: EASE_OUT }}
              className="text-xs sm:text-sm text-[#57534E] leading-7 max-w-md mx-auto lg:mx-0"
            >
              طراحی و اجرای محصولات دیجیتال سریع، امن و مقیاس‌پذیر متناسب با رشد کسب‌وکار شما.
            </motion.p>

            {/* Dual Compact Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.28, ease: EASE_OUT }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openOrderModal()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C24927] hover:bg-[#A93C1E] active:bg-[#933217] text-white font-bold text-xs sm:text-sm px-6 py-3 min-h-[46px] shadow-[0_12px_26px_-10px_rgba(194,73,39,0.5)] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0]"
              >
                <Send className="h-4 w-4 shrink-0" />
                <span>درخواست مشاوره تخصصی</span>
              </motion.button>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="#services"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white border border-[#E7DDD2] hover:border-[#D6CFC4] text-[#1C1917] font-bold text-xs sm:text-sm px-6 py-3 min-h-[46px] shadow-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                >
                  <Layers className="h-4 w-4 text-[#B84321] shrink-0" />
                  <span>خدمات و راهکارها</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Left Column (RTL End): Sculpted Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              style={{ perspective: 1100 }}
              className="relative w-full max-w-[315px] sm:max-w-[345px]"
            >
              <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="relative"
              >
                <div className="rounded-[28px] bg-white p-2.5 border border-white shadow-[0_24px_56px_-20px_rgba(28,25,23,0.16)]">
                  <div className="relative aspect-[4/5] w-full rounded-[22px] overflow-hidden bg-[#F3ECE2]">
                    <img
                      src={portraitSrc}
                      alt={settings.brandName}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Top-Left Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
                  transition={{
                    opacity: { duration: 0.45, delay: 0.42 },
                    x: { duration: 0.45, delay: 0.42, ease: EASE_OUT },
                    y: { duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
                  }}
                  className="absolute top-4 left-3 sm:-left-5 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#EFE6DC] shadow-[0_12px_26px_-10px_rgba(28,25,23,0.16)] px-3.5 py-1.5 text-xs font-bold text-[#1C1917] tabular-nums"
                >
                  <span>۵۰+ پروژه موفق</span>
                  <Star className="h-3.5 w-3.5 text-[#C24927] fill-[#C24927] shrink-0" />
                </motion.div>

                {/* Bottom-Right Identity Card */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: [0, 4, 0] }}
                  transition={{
                    opacity: { duration: 0.45, delay: 0.52 },
                    y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 },
                  }}
                  className="absolute bottom-4 right-3 sm:right-4 inline-flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-white shadow-[0_14px_30px_-12px_rgba(28,25,23,0.18)] px-3.5 py-2.5"
                >
                  <span className="h-9 w-9 rounded-xl bg-[#F9EDE4] text-[#C24927] flex items-center justify-center shrink-0">
                    <UserCheck className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-xs sm:text-sm font-bold text-[#1C1917]">
                      {settings.brandName}
                    </div>
                    <div className="text-[11px] text-[#57534E] mt-0.5">
                      بنیان‌گذار و معمار سیستم
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Compact Iconic 4-Item Trust Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36, ease: EASE_OUT }}
          className="rounded-3xl lg:rounded-full bg-white/90 backdrop-blur-xl border border-[#EFE6DC] shadow-[0_16px_40px_-20px_rgba(28,25,23,0.12)] px-5 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-x-reverse divide-[#EFE6DC]"
        >
          {TRUST_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.44 + idx * 0.06, ease: EASE_OUT }}
                className="flex items-center justify-start lg:justify-center gap-2.5 lg:px-4"
              >
                <span className="h-9 w-9 rounded-full bg-[#FAF2EB] text-[#C24927] flex items-center justify-center shrink-0">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="leading-tight min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-[#1C1917] tabular-nums truncate">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-[#57534E] mt-0.5 truncate">
                    {item.subtitle}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="flex justify-center pt-5"
        >
          <a
            href="#portfolio"
            className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#57534E] hover:text-[#C24927] transition-colors duration-200 min-h-[44px] px-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            <span
              aria-hidden="true"
              className="h-6 w-3.5 rounded-full border border-[#A8A095] flex justify-center pt-1"
            >
              <motion.span
                animate={{ y: [0, 6, 0], opacity: [1, 0.35, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-1.5 w-1 rounded-full bg-[#C24927]"
              />
            </span>
            <span>مشاهده پروژه‌ها و خدمات</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
