"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Rocket, Send, Play } from "lucide-react";
import type { StudioSiteSettings } from "@/services/settings.service";
import { useQuickOrder } from "@/components/public/QuickOrderModal";
import { HeroPortraitStage } from "@/components/public/HeroPortraitStage";

interface HeroSectionProps {
  settings: StudioSiteSettings;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ settings }: HeroSectionProps) {
  const { openOrderModal } = useQuickOrder();
  const prefersReducedMotion = useReducedMotion();

  const portraitSrc = settings.heroImageUrl || "/images/hero-portrait.jpg";
  const portraitPosition = settings.heroPortraitPosition || "center top";
  const portraitScale =
    typeof settings.heroPortraitScale === "number"
      ? settings.heroPortraitScale
      : 1.0;

  return (
    <section
      id="top"
      className="relative bg-[#FAF6F0] overflow-x-clip -mt-[76px] sm:-mt-[84px] pt-[98px] sm:pt-[118px] pb-8 sm:pb-10"
    >
      {/* Ambient Background Shapes (Non-blocking Warm Cream/Sand SVGs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Top-right soft warm sand & apricot organic curved blob */}
        <svg
          viewBox="0 0 600 520"
          fill="none"
          className="absolute -top-10 -right-16 w-[420px] sm:w-[560px] h-auto"
        >
          <path
            d="M350 -40 C480 -30 620 40 620 220 C620 390 480 470 330 430 C210 395 160 280 205 155 C235 70 250 -45 350 -40 Z"
            fill="rgba(243, 232, 218, 0.72)"
          />
          <path
            d="M175 18 C225 145 140 275 42 355"
            stroke="rgba(226, 202, 185, 0.6)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M520 12 C455 155 470 280 570 375"
            stroke="rgba(255, 255, 255, 0.78)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        {/* Bottom-left soft warm cream & blush organic rounded blobs */}
        <svg
          viewBox="0 0 620 460"
          fill="none"
          className="absolute -bottom-16 -left-24 w-[440px] sm:w-[600px] h-auto"
        >
          <path
            d="M-30 140 C95 75 235 100 320 200 C405 300 410 430 270 460 C130 490 -40 430 -40 290 Z"
            fill="rgba(243, 232, 218, 0.7)"
          />
          <path
            d="M420 280 C510 255 585 310 595 390 C605 460 510 470 430 445 C365 425 355 300 420 280 Z"
            fill="rgba(253, 242, 238, 0.65)"
          />
        </svg>

        {/* Delicate subtle coral-tinted wave line sweeping behind portrait-to-services transition */}
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          preserveAspectRatio="none"
          className="hidden lg:block absolute bottom-6 inset-x-0 w-full h-32 opacity-70"
        >
          <path
            d="M0 175 C 320 75, 640 165, 980 115 C 1200 82, 1340 42, 1440 25"
            stroke="rgba(229, 77, 50, 0.14)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1380px] px-3 sm:px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Right Column (RTL Start): Hero Copy & CTAs */}
          <div className="lg:col-span-6 relative z-20 space-y-5 text-center lg:text-right">
            {/* Top Blush Tag Pill */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 rounded-full bg-[#FDF2EE] border border-[#E54D32]/15 px-3.5 py-1.5"
            >
              <Rocket className="h-3.5 w-3.5 text-[#E54D32] shrink-0" />
              <span className="text-xs font-semibold text-[#B43820]">
                {settings.heroBadge || "مهندسی و توسعه اختصاصی نرم‌افزار"}
              </span>
            </motion.div>

            {/* Main 2-Line Heading */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.05, ease: EASE_OUT }}
              className="space-y-1.5"
            >
              <span className="block text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-extrabold text-[#111827] leading-[1.3] tracking-tight">
                {settings.headline || "توسعه‌دهنده ارشد موبایل و وب"}
              </span>
              <span className="block text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-black text-[#E54D32] leading-[1.22] tracking-tight">
                {settings.brandName || "سعید دسترس"}
              </span>
            </motion.h1>

            {/* 2-Line Formal Personal Intro */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.1, ease: EASE_OUT }}
              className="text-[15px] sm:text-base text-[#4B5563] leading-[1.85] max-w-xl mx-auto lg:mx-0 whitespace-pre-line text-pretty"
            >
              {settings.shortBio}
            </motion.p>

            {/* CTA Row */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.15, ease: EASE_OUT }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-1"
            >
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => openOrderModal()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D13E24] hover:bg-[#B8321B] active:bg-[#9E2815] text-white font-bold text-sm px-6 py-3 min-h-[48px] shadow-[0_10px_25px_rgba(229,77,50,0.25)] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0]"
              >
                <Send className="h-4 w-4 shrink-0" />
                <span>ثبت سفارش پروژه</span>
              </motion.button>

              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              >
                <Link
                  href="#portfolio"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-white hover:bg-[#FCFAF7] border border-[#E7DDD2] shadow-[0_6px_20px_rgba(28,25,23,0.05)] text-[#111827] font-bold text-sm px-6 py-3 min-h-[48px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
                >
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 rounded-md border border-[#E54D32]/65 text-[#E54D32] flex items-center justify-center shrink-0"
                  >
                    <Play className="h-2.5 w-2.5 fill-transparent" />
                  </span>
                  <span>مشاهده نمونه‌کارها</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Left Column (RTL End): Dynamic Swappable Portrait Stage with Fades & Badges */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-6 relative z-10 lg:-ms-8"
          >
            <HeroPortraitStage
              imageUrl={portraitSrc}
              objectPosition={portraitPosition}
              scale={portraitScale}
              alt={`${settings.brandName} — استودیو توسعه اپ و وب`}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
