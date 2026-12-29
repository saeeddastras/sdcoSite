"use client";

import * as React from "react";
import {
  MessageCircleHeart,
  PenTool,
  FileCheck2,
  Rocket,
  Headphones,
  Check,
  ArrowLeft,
  Route,
} from "lucide-react";
import { useQuickOrder } from "@/components/public/QuickOrderModal";

const JOURNEY_PHASES = [
  {
    step: "۰۱",
    icon: MessageCircleHeart,
    title: "نیازسنجی",
    summary: "تعیین هدف و زمان‌بندی نسخه اول در گفتگوی رایگان.",
    chips: ["رایگان", "برآورد سریع"],
  },
  {
    step: "۰۲",
    icon: PenTool,
    title: "طراحی",
    summary: "تایید جریان صفحات و تجربه کاربری پیش از کدنویسی.",
    chips: ["پیش‌نمایش", "تایید شما"],
  },
  {
    step: "۰۳",
    icon: FileCheck2,
    title: "قرارداد",
    summary: "فازبندی شفاف و پرداخت مرحله‌ای متناسب با تحویل.",
    chips: ["قرارداد NDA", "پرداخت مرحله‌ای"],
  },
  {
    step: "۰۴",
    icon: Rocket,
    title: "ساخت و دمو",
    summary: "ارسال نسخه قابل تست روی گوشی یا وب در پایان هر هفته.",
    chips: ["دموی هفتگی", "ارتباط مستقیم"],
  },
  {
    step: "۰۵",
    icon: Headphones,
    title: "انتشار و کد",
    summary: "انتشار در مارکت‌ها، تحویل سورس‌کد و پشتیبانی فنی.",
    chips: ["۱۰۰٪ مالکیت کد", "پشتیبانی لانچ"],
  },
];

export function CollaborationJourneySection({ brandName }: { brandName: string }) {
  const { openOrderModal } = useQuickOrder();
  const [selectedPhase, setSelectedPhase] = React.useState(0);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const current = JOURNEY_PHASES[selectedPhase];
  const CurrentIcon = current.icon;

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      nextIdx = (idx + 1) % JOURNEY_PHASES.length;
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      nextIdx = (idx - 1 + JOURNEY_PHASES.length) % JOURNEY_PHASES.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = JOURNEY_PHASES.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setSelectedPhase(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="journey"
      className="py-14 sm:py-16 border-b border-[#E7DDD2] studio-bg-mesh"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-2xl bg-[#0F766E]/10 border border-[#0F766E]/20 text-[#0F766E] flex items-center justify-center shrink-0">
              <Route className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl lg:text-[22px] font-bold text-[#1C1917] leading-[1.3]">
                مسیر ۵ گامه همکاری
              </h2>
              <p className="text-xs text-[#57534E]">از ایده تا انتشار با {brandName}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openOrderModal()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C24927] hover:bg-[#A93C1E] text-white font-bold text-xs px-4 py-2 min-h-[44px] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            <span>شروع از گام اول</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 5 Iconic Stepper Tiles in One Clean Row */}
        <div
          role="tablist"
          aria-label="مراحل همکاری"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
        >
          {JOURNEY_PHASES.map((phase, idx) => {
            const Icon = phase.icon;
            const active = idx === selectedPhase;
            return (
              <button
                key={phase.step}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`journey-tab-${idx}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="journey-panel"
                tabIndex={active ? 0 : -1}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                onClick={() => setSelectedPhase(idx)}
                className={`text-right rounded-2xl p-4 min-h-[84px] border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] ${
                  active
                    ? "bg-[#1C1917] border-[#1C1917] text-white shadow-md"
                    : "bg-white/90 backdrop-blur-md border-[#E7DDD2] text-[#1C1917] hover:border-[#B84321]/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${
                      active
                        ? "bg-[#C24927] text-white"
                        : "bg-[#FAF2EB] text-[#C24927]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      active ? "text-[#FBBF24]" : "text-[#57534E]"
                    }`}
                  >
                    {phase.step}
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-bold truncate">
                  {phase.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Concise Active Step Bar */}
        <div
          id="journey-panel"
          role="tabpanel"
          aria-labelledby={`journey-tab-${selectedPhase}`}
          aria-live="polite"
          className="rounded-2xl bg-white/90 backdrop-blur-md border border-[#E7DDD2] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="h-9 w-9 rounded-xl bg-[#F9EDE4] text-[#C24927] flex items-center justify-center shrink-0">
              <CurrentIcon className="h-4 w-4" />
            </span>
            <p className="text-xs sm:text-sm font-medium text-[#292524] leading-6">
              {current.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {current.chips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1 rounded-full bg-[#FAF6F0] border border-[#E7DDD2] px-3 py-1 text-[11px] font-bold text-[#0F766E]"
              >
                <Check className="h-3 w-3" />
                <span>{chip}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
