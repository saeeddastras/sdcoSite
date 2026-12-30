"use client";

import * as React from "react";
import {
  Puzzle,
  Settings,
  Smartphone,
  ArrowRight,
  Briefcase,
  Star,
  Clock,
  Headphones,
  ArrowUp,
} from "lucide-react";
import { useQuickOrder } from "@/components/public/QuickOrderModal";
import {
  ORDER_PRODUCTS,
  UNSURE_PLATFORM_OPTION,
  type OrderStageId,
} from "@/lib/scenarios";

const SERVICE_CARDS: Array<{
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Puzzle;
  iconWrapperClass: string;
  iconRoundedClass: string;
  guaranteeIcon: typeof Briefcase;
  guaranteeIconClass: string;
  guaranteeText: string;
  stageId: OrderStageId;
  product: string;
  note: string;
}> = [
  {
    id: "custom-dev",
    title: "توسعه سفارشی",
    subtitle: "طبق نیاز کسب‌وکار شما",
    icon: Puzzle,
    iconWrapperClass: "bg-blue-50 text-blue-600",
    iconRoundedClass: "rounded-2xl",
    guaranteeIcon: Briefcase,
    guaranteeIconClass: "text-slate-500",
    guaranteeText: "سابقه موفق در پروژه‌های مختلف",
    stageId: "organize-system",
    product: ORDER_PRODUCTS[2],
    note: "قصد سفارش توسعه سیستم سفارشی متناسب با نیاز کسب‌وکارم را دارم.",
  },
  {
    id: "consulting",
    title: "مشاوره و راهنمایی",
    subtitle: "انتخاب بهترین راهکار",
    icon: Settings,
    iconWrapperClass: "bg-orange-50 text-orange-500",
    iconRoundedClass: "rounded-2xl",
    guaranteeIcon: Star,
    guaranteeIconClass: "text-amber-500 fill-amber-400",
    guaranteeText: "کیفیت تضمینی با رعایت استانداردها",
    stageId: "just-explore",
    product: UNSURE_PLATFORM_OPTION,
    note: "برای انتخاب بهترین راهکار فنی و طراحی پروژه به مشاوره نیاز دارم.",
  },
  {
    id: "mobile-app",
    title: "اپلیکیشن موبایل",
    subtitle: "اندروید و Flutter",
    icon: Smartphone,
    iconWrapperClass: "bg-blue-50 text-blue-500",
    iconRoundedClass: "rounded-2xl",
    guaranteeIcon: Clock,
    guaranteeIconClass: "text-slate-500",
    guaranteeText: "تحویل به‌موقع بر اساس توافق",
    stageId: "grow-business",
    product: ORDER_PRODUCTS[1],
    note: "قصد سفارش ساخت اپلیکیشن موبایل اندروید و Flutter را دارم.",
  },
  {
    id: "web-projects",
    title: "پروژه‌های وب",
    subtitle: "وب‌سایت‌های مدرن و حرفه‌ای",
    icon: ArrowRight,
    iconWrapperClass: "bg-red-50 text-[#E54D32]",
    iconRoundedClass: "rounded-full",
    guaranteeIcon: Headphones,
    guaranteeIconClass: "text-slate-500",
    guaranteeText: "پشتیبانی مداوم بعد از تحویل",
    stageId: "grow-business",
    product: ORDER_PRODUCTS[0],
    note: "قصد سفارش وب‌سایت مدرن و حرفه‌ای را دارم.",
  },
];

export function ServicesOverviewStrip() {
  const { openOrderModal } = useQuickOrder();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="services-overview"
      className="scroll-mt-24 pt-6 pb-16 sm:pt-8 sm:pb-20 bg-gradient-to-b from-[#FAF6F0] via-[#FCFAF7] to-[#FAF6F0] border-b border-[#E7DDD2]"
    >
      <div className="mx-auto max-w-[1380px] px-3 sm:px-5 space-y-8">
        {/* Centered Header Flanked by Horizontal Divider Lines */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px w-12 sm:w-20 bg-[#E7DDD2]" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111827] tracking-tight">
              خدمات و سوابق ما
            </h2>
            <span aria-hidden="true" className="h-px w-12 sm:w-20 bg-[#E7DDD2]" />
          </div>
          <p className="text-sm text-[#4B5563] leading-[1.7] text-pretty">
            راهکارهای حرفه‌ای برای ایده‌های شما با تضمین کیفیت، تحویل به‌موقع و پشتیبانی مداوم
          </p>
        </div>

        {/* 4-Column Responsive Card Grid (Right to Left in RTL) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICE_CARDS.map((card) => {
            const Icon = card.icon;
            const GuaranteeIcon = card.guaranteeIcon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() =>
                  openOrderModal({
                    stageId: card.stageId,
                    product: card.product,
                    note: card.note,
                  })
                }
                className="group text-right bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgba(28,25,23,0.04)] border border-[#E7DDD2]/85 hover:border-[#D6CFC4] hover:shadow-[0_14px_34px_rgba(28,25,23,0.07)] flex flex-col justify-between transition duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
              >
                {/* Top Icon + Title + Subtitle */}
                <div className="flex items-center gap-3.5 w-full">
                  <span
                    className={`h-12 w-12 ${card.iconRoundedClass} ${card.iconWrapperClass} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-[#111827] leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#4B5563] mt-0.5 leading-relaxed">
                      {card.subtitle}
                    </p>
                  </div>
                </div>

                {/* Bottom Guarantee Pill */}
                <div className="w-full bg-[#FAF6F0] border border-[#E7DDD2]/60 rounded-xl px-2.5 py-2 text-[11px] xl:text-xs text-[#4B5563] flex items-center gap-1.5 mt-5 font-medium">
                  <GuaranteeIcon className={`h-3.5 w-3.5 shrink-0 ${card.guaranteeIconClass}`} />
                  <span className="leading-snug">{card.guaranteeText}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fixed Bottom-Left Back-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="بازگشت به بالای صفحه"
        className="fixed bottom-6 left-6 z-30 w-11 h-11 rounded-full bg-[#111827] hover:bg-[#D13E24] text-white shadow-lg flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32] focus-visible:ring-offset-2"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </section>
  );
}
