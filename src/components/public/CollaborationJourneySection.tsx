"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  MessageCircleHeart,
  PenTool,
  FileCheck2,
  Layers,
  Rocket,
  Infinity as InfinityIcon,
  ArrowLeft,
  Route,
  CheckCircle2,
} from "lucide-react";
import { useQuickOrder } from "@/components/public/QuickOrderModal";

const JOURNEY_PHASES = [
  {
    step: "۱",
    icon: MessageCircleHeart,
    title: "نیازسنجی و مشاوره",
    shortDesc: "گفتگوی رایگان درباره هدف و نیاز کار",
    deliverable: "صورت‌جلسه شفاف امکانات موردنیاز و پیشنهاد ساده‌ترین مسیر فنی متناسب با بودجه شما",
    leftPercent: 88,
    yPx: 128,
    cardPlacement: "above" as const,
  },
  {
    step: "۲",
    icon: PenTool,
    title: "طراحی اولیه",
    shortDesc: "تایید ظاهر و مسیر کار پیش از ساخت",
    deliverable: "پیش‌نمایش صفحات کلیدی و تجربه کاربری فارسی برای تایید شما پیش از شروع کدنویسی",
    leftPercent: 72.8,
    yPx: 252,
    cardPlacement: "below" as const,
  },
  {
    step: "۳",
    icon: FileCheck2,
    title: "قرارداد شفاف",
    shortDesc: "فازبندی روشن و پرداخت مرحله‌ای",
    deliverable: "توافق‌نامه مکتوب با جدول زمان‌بندی فازها و تسویه متناسب با تحویل هر مرحله",
    leftPercent: 57.6,
    yPx: 128,
    cardPlacement: "above" as const,
  },
  {
    step: "۴",
    icon: Layers,
    title: "ساخت و دموی هفتگی",
    shortDesc: "تست نسخه واقعی در پایان هر هفته",
    deliverable: "نسخه قابل نصب روی گوشی یا لینک تست وب در پایان هر هفته برای بررسی پیشرفت واقعی",
    leftPercent: 42.4,
    yPx: 252,
    cardPlacement: "below" as const,
  },
  {
    step: "۵",
    icon: Rocket,
    title: "راه‌اندازی و تحویل",
    shortDesc: "انتشار، آموزش و ۱۰۰٪ مالکیت کد",
    deliverable: "انتشار نهایی در دامنه یا مارکت‌ها (بازار، مایکت، گوگل‌پلی) + تحویل مخزن کد و آموزش پنل",
    leftPercent: 27.2,
    yPx: 128,
    cardPlacement: "above" as const,
  },
  {
    step: "۶",
    icon: InfinityIcon,
    title: "پشتیبانی و همراهی",
    shortDesc: "به‌روزرسانی، توسعه و همراهی بی‌پایان",
    deliverable: "پشتیبانی فنی پس از انتشار و افزودن قابلیت‌های جدید همراه با رشد کسب‌وکار شما",
    leftPercent: 12,
    yPx: 252,
    cardPlacement: "below" as const,
  },
] as const;

const DESKTOP_ROAD_PATH =
  "M 880 128 C 804 128, 804 252, 728 252 C 652 252, 652 128, 576 128 C 500 128, 500 252, 424 252 C 348 252, 348 128, 272 128 C 196 128, 196 252, 120 252";

const DESKTOP_ENDLESS_TAIL_PATH = "M 120 252 C 92 252, 68 244, 46 236";

const DESKTOP_X_STOPS = [880, 728, 576, 424, 272, 100] as const;

const MOBILE_ROAD_PATH =
  "M 54 44 C 54 92, 26 112, 26 154 C 26 196, 54 216, 54 264 C 54 312, 26 332, 26 374 C 26 416, 54 436, 54 484 C 54 532, 26 552, 26 594";

const MOBILE_ENDLESS_TAIL_PATH = "M 26 594 C 26 618, 36 632, 40 648";

const MOBILE_Y_STOPS = [44, 154, 264, 374, 484, 604] as const;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function CollaborationJourneySection({ brandName }: { brandName: string }) {
  const { openOrderModal } = useQuickOrder();
  const prefersReducedMotion = useReducedMotion();
  const gradientId = React.useId();
  const tailFadeGradId = React.useId();
  const desktopClipId = React.useId();
  const mobileGradientId = React.useId();
  const mobileTailFadeGradId = React.useId();
  const mobileClipId = React.useId();

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const isNearViewport = useInView(sectionRef, { margin: "120px 0px" });
  const animateLoop = isNearViewport && !prefersReducedMotion;

  const [activeStep, setActiveStep] = React.useState(0);
  const [hasEnteredView, setHasEnteredView] = React.useState(false);
  const [userInteracted, setUserInteracted] = React.useState(false);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!hasEnteredView || userInteracted) return;
    if (prefersReducedMotion) {
      setActiveStep(JOURNEY_PHASES.length - 1);
      return;
    }
    if (activeStep >= JOURNEY_PHASES.length - 1) return;

    const timer = window.setTimeout(() => {
      setActiveStep((prev) => Math.min(prev + 1, JOURNEY_PHASES.length - 1));
    }, 450);

    return () => window.clearTimeout(timer);
  }, [hasEnteredView, userInteracted, activeStep, prefersReducedMotion]);

  const selectStep = (idx: number) => {
    setUserInteracted(true);
    setActiveStep(idx);
  };

  const desktopRevealX = DESKTOP_X_STOPS[activeStep] ?? 100;
  const mobileRevealHeight = MOBILE_Y_STOPS[activeStep] ?? 604;
  const isSupportActive = activeStep >= JOURNEY_PHASES.length - 1;
  const selectedPhase = JOURNEY_PHASES[activeStep] ?? JOURNEY_PHASES[0];

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="scroll-mt-24 py-16 sm:py-20 border-b border-[#E7DDD2] studio-bg-mesh"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-11 w-11 rounded-2xl bg-[#0F766E]/10 border border-[#0F766E]/20 text-[#0F766E] flex items-center justify-center shrink-0">
              <Route className="h-5 w-5" />
            </span>
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917] leading-[1.35]">
                مسیر گام‌به‌گام همکاری
              </h2>
              <p className="text-sm text-[#57534E] leading-[1.6] text-pretty">
                از اولین گفتگو تا راه‌اندازی و پشتیبانی همیشگی با {brandName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openOrderModal({ stageId: "grow-business" })}
            className="inline-flex items-center gap-2 rounded-full bg-[#C24927] hover:bg-[#A93C1E] text-white font-bold text-sm px-5 py-2.5 min-h-[44px] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            <span>شروع از گام اول</span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>

        {/* Scenic Illustrated Roadmap Frame (Clean Border, Zero Heavy Shadow) */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FAF3E8] to-[#F3E9DB] border border-[#E7DDD2] p-5 sm:p-8 space-y-6">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 380"
            preserveAspectRatio="none"
            className="pointer-events-none hidden lg:block absolute inset-x-0 top-0 w-full h-[420px]"
          >
            <path
              d="M 0 380 L 0 285 Q 240 215, 480 275 T 1000 245 L 1000 380 Z"
              fill="#EADCCF"
              fillOpacity="0.4"
            />
            <path
              d="M 0 380 L 0 325 Q 290 275, 560 320 T 1000 295 L 1000 380 Z"
              fill="#E2D1BF"
              fillOpacity="0.4"
            />
          </svg>

          {/* Desktop Winding Scenic Road */}
          <div className="hidden lg:block relative w-full h-[380px]">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 380"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              <defs>
                <linearGradient id={gradientId} x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#C24927" />
                  <stop offset="55%" stopColor="#E07A2F" />
                  <stop offset="100%" stopColor="#0F766E" />
                </linearGradient>

                <linearGradient id={tailFadeGradId} x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#0F766E" stopOpacity="0.95" />
                  <stop offset="65%" stopColor="#0F766E" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#0F766E" stopOpacity="0.08" />
                </linearGradient>

                <clipPath id={desktopClipId}>
                  <motion.rect
                    y="0"
                    height="380"
                    initial={{ x: 880, width: 20 }}
                    animate={{
                      x: desktopRevealX,
                      width: 920 - desktopRevealX,
                    }}
                    transition={{ duration: 0.75, ease: EASE_OUT }}
                  />
                </clipPath>
              </defs>

              <motion.path
                d={DESKTOP_ENDLESS_TAIL_PATH}
                fill="none"
                stroke={`url(#${tailFadeGradId})`}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="2 9"
                vectorEffect="non-scaling-stroke"
                initial={{ opacity: 0.25 }}
                animate={
                  !animateLoop
                    ? { opacity: isSupportActive ? 1 : 0.3 }
                    : {
                        opacity: isSupportActive ? 1 : 0.35,
                        strokeDashoffset: [0, -22],
                      }
                }
                transition={{
                  opacity: { duration: 0.5 },
                  strokeDashoffset: {
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }}
              />

              <path
                d={DESKTOP_ROAD_PATH}
                transform="translate(0 6)"
                fill="none"
                stroke="rgba(28, 25, 23, 0.12)"
                strokeWidth="26"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />

              <path
                d={DESKTOP_ROAD_PATH}
                fill="none"
                stroke="#DFD2C2"
                strokeWidth="24"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />

              <path
                d={DESKTOP_ROAD_PATH}
                fill="none"
                stroke="#292524"
                strokeWidth="16"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />

              <motion.path
                d={DESKTOP_ROAD_PATH}
                fill="none"
                stroke="#FAF6F0"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="6 8"
                vectorEffect="non-scaling-stroke"
                animate={
                  animateLoop ? { strokeDashoffset: [0, -28] } : undefined
                }
                transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
              />

              <path
                d={DESKTOP_ROAD_PATH}
                clipPath={`url(#${desktopClipId})`}
                fill="none"
                stroke={`url(#${gradientId})`}
                strokeWidth="5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />

              {animateLoop && (
                <g opacity="0.95">
                  <circle r="8" fill="#F59E0B" fillOpacity="0.28">
                    <animateMotion
                      dur="8s"
                      repeatCount="indefinite"
                      path={DESKTOP_ROAD_PATH}
                    />
                  </circle>
                  <circle r="4" fill="#FBBF24" stroke="#1C1917" strokeWidth="1.2">
                    <animateMotion
                      dur="8s"
                      repeatCount="indefinite"
                      path={DESKTOP_ROAD_PATH}
                    />
                  </circle>
                </g>
              )}
            </svg>

            {/* 6 Single-Tab-Stop Milestone Stations */}
            <ol className="list-none m-0 p-0">
              {JOURNEY_PHASES.map((phase, idx) => {
                const Icon = phase.icon;
                const isAbove = phase.cardPlacement === "above";
                const isReached = idx <= activeStep;
                const isCurrent = idx === activeStep;
                const isSupport = idx === JOURNEY_PHASES.length - 1;

                return (
                  <li
                    key={phase.step}
                    style={{ left: `${phase.leftPercent}%` }}
                    className="absolute inset-y-0 -translate-x-1/2 w-[152px] xl:w-[180px]"
                  >
                    <button
                      type="button"
                      aria-pressed={isCurrent}
                      onClick={() => selectStep(idx)}
                      onMouseEnter={() => selectStep(idx)}
                      className="group absolute inset-0 w-full h-full cursor-pointer focus:outline-none"
                    >
                      {/* Card */}
                      <span
                        style={
                          isAbove
                            ? { bottom: `${380 - phase.yPx + 30}px` }
                            : { top: `${phase.yPx + 30}px` }
                        }
                        className={`block absolute left-1/2 -translate-x-1/2 w-full rounded-2xl px-3 py-2.5 text-center border transition-all duration-200 group-focus-visible:ring-2 group-focus-visible:ring-[#B84321] ${
                          isCurrent
                            ? isSupport
                              ? "bg-white border-[#0F766E] -translate-y-0.5"
                              : "bg-white border-[#C24927] -translate-y-0.5"
                            : isReached
                              ? "bg-white/95 border-[#DFD2C2] group-hover:border-[#C24927]/60"
                              : "bg-white/85 border-[#E7DDD2] group-hover:bg-white group-hover:border-[#C24927]/50"
                        }`}
                      >
                        <span className="flex items-center justify-center gap-1.5">
                          <span
                            className={`text-[13px] font-extrabold tabular-nums shrink-0 ${
                              isSupport && isReached ? "text-[#0F766E]" : "text-[#C24927]"
                            }`}
                          >
                            {phase.step}.
                          </span>
                          <span className="text-[13px] font-bold text-[#1C1917] leading-[1.4] line-clamp-2">
                            {phase.title}
                          </span>
                        </span>
                        <span className="block mt-1 text-xs text-[#57534E] leading-[1.55]">
                          {phase.shortDesc}
                        </span>
                      </span>

                      {/* Decorative Station Pin (No Separate Tab Stop) */}
                      <span
                        aria-hidden="true"
                        style={{ top: `${phase.yPx}px` }}
                        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
                      >
                        {isCurrent && animateLoop && (
                          <motion.span
                            animate={{ scale: [1, 1.55, 1], opacity: [0.55, 0, 0.55] }}
                            transition={{
                              duration: 2.1,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            className={`absolute inset-0 rounded-full ${
                              isSupport ? "bg-[#0F766E]/45" : "bg-[#C24927]/45"
                            }`}
                          />
                        )}

                        <motion.span
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : { scale: isCurrent ? 1.12 : 1 }
                          }
                          transition={{ type: "spring", stiffness: 360, damping: 22 }}
                          className={`relative h-11 w-11 rounded-full border-2 flex items-center justify-center transition-colors duration-200 ${
                            isReached
                              ? isSupport
                                ? "bg-[#0F766E] border-white text-white"
                                : "bg-[#C24927] border-white text-white"
                              : "bg-white border-[#C24927] text-[#C24927]"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </motion.span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Mobile & Tablet Scenic Vertical Winding Road (Single Button per Step >= 44px) */}
          <div className="lg:hidden relative pb-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 80 660"
              preserveAspectRatio="none"
              className="pointer-events-none absolute right-0 top-0 bottom-0 w-[80px] h-full"
            >
              <defs>
                <linearGradient
                  id={mobileGradientId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#C24927" />
                  <stop offset="55%" stopColor="#E07A2F" />
                  <stop offset="100%" stopColor="#0F766E" />
                </linearGradient>

                <linearGradient id={mobileTailFadeGradId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0F766E" stopOpacity="0.95" />
                  <stop offset="65%" stopColor="#0F766E" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#0F766E" stopOpacity="0.08" />
                </linearGradient>

                <clipPath id={mobileClipId}>
                  <motion.rect
                    x="0"
                    y="0"
                    width="80"
                    initial={{ height: 44 }}
                    animate={{ height: mobileRevealHeight }}
                    transition={{ duration: 0.75, ease: EASE_OUT }}
                  />
                </clipPath>
              </defs>

              <motion.path
                d={MOBILE_ENDLESS_TAIL_PATH}
                fill="none"
                stroke={`url(#${mobileTailFadeGradId})`}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="2 9"
                initial={{ opacity: 0.25 }}
                animate={
                  !animateLoop
                    ? { opacity: isSupportActive ? 1 : 0.3 }
                    : {
                        opacity: isSupportActive ? 1 : 0.35,
                        strokeDashoffset: [0, -22],
                      }
                }
                transition={{
                  opacity: { duration: 0.5 },
                  strokeDashoffset: {
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }}
              />

              <path
                d={MOBILE_ROAD_PATH}
                fill="none"
                stroke="#DFD2C2"
                strokeWidth="20"
                strokeLinecap="round"
              />
              <path
                d={MOBILE_ROAD_PATH}
                fill="none"
                stroke="#292524"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <path
                d={MOBILE_ROAD_PATH}
                fill="none"
                stroke="#FAF6F0"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="6 8"
              />
              <path
                d={MOBILE_ROAD_PATH}
                clipPath={`url(#${mobileClipId})`}
                fill="none"
                stroke={`url(#${mobileGradientId})`}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            <ol className="relative space-y-4">
              {JOURNEY_PHASES.map((phase, idx) => {
                const Icon = phase.icon;
                const isReached = idx <= activeStep;
                const isCurrent = idx === activeStep;
                const isSupport = idx === JOURNEY_PHASES.length - 1;
                const pinRightClass = idx % 2 === 0 ? "right-[4px]" : "right-[32px]";

                return (
                  <li key={phase.step} className="relative">
                    <button
                      type="button"
                      aria-pressed={isCurrent}
                      onClick={() => selectStep(idx)}
                      className="w-full relative flex items-center pr-[88px] min-h-[88px] text-right cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute ${pinRightClass} top-1/2 -translate-y-1/2 z-10 h-11 w-11 rounded-full border-2 flex items-center justify-center transition-colors duration-200 ${
                          isReached
                            ? isSupport
                              ? "bg-[#0F766E] border-white text-white"
                              : "bg-[#C24927] border-white text-white"
                            : "bg-white border-[#C24927] text-[#C24927]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>

                      <span
                        className={`w-full min-w-0 rounded-2xl px-4 py-3 border transition-colors duration-200 ${
                          isCurrent
                            ? isSupport
                              ? "bg-white border-[#0F766E]"
                              : "bg-white border-[#C24927]"
                            : "bg-white/95 border-[#E7DDD2] hover:border-[#C24927]/50"
                        }`}
                      >
                        <span
                          className={`text-sm font-bold flex items-center gap-1.5 ${
                            isCurrent
                              ? isSupport
                                ? "text-[#0F766E]"
                                : "text-[#B84321]"
                              : "text-[#1C1917]"
                          }`}
                        >
                          <span
                            className={`font-extrabold tabular-nums ${
                              isSupport && isReached ? "text-[#0F766E]" : "text-[#C24927]"
                            }`}
                          >
                            {phase.step}.
                          </span>
                          <span className="line-clamp-2">{phase.title}</span>
                        </span>
                        <span className="block mt-1 text-xs sm:text-sm text-[#57534E] leading-[1.65]">
                          {phase.shortDesc}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Active Milestone Concrete Deliverable Strip */}
          <div className="relative z-10 pt-5 border-t border-[#E7DDD2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <CheckCircle2 className="h-5 w-5 text-[#0F766E] shrink-0 mt-0.5" />
              <div className="space-y-1 min-w-0">
                <div className="text-sm font-bold text-[#1C1917]">
                  گام {selectedPhase.step}: {selectedPhase.title}
                </div>
                <p className="text-xs sm:text-sm text-[#57534E] leading-[1.7] text-pretty">
                  خروجی این مرحله: {selectedPhase.deliverable}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openOrderModal({
                  stageId: "grow-business",
                  note: `علاقه‌مند به شروع همکاری از «گام ${selectedPhase.step}: ${selectedPhase.title}» هستم.`,
                })
              }
              className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-white hover:bg-[#FAF6F0] border border-[#E7DDD2] hover:border-[#B84321]/50 px-4 py-2.5 min-h-[44px] text-xs font-bold text-[#1C1917] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
            >
              <span>شروع از همین مرحله</span>
              <ArrowLeft className="h-3.5 w-3.5 text-[#C24927]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
