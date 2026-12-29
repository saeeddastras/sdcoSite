"use client";

import * as React from "react";
import {
  Smartphone,
  Globe,
  WifiOff,
  Gauge,
  ArrowLeft,
  Check,
  Minus,
  Compass,
  CreditCard,
  Bell,
  Search,
  Database,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useQuickOrder } from "@/components/public/QuickOrderModal";
import { PLATFORM_OPTIONS, PROJECT_SCENARIOS } from "@/lib/scenarios";

const BUSINESS_CAPABILITIES = [
  {
    id: "mobile",
    icon: Smartphone,
    tag: "موبایل",
    scenario: PROJECT_SCENARIOS[1].value,
    platform: PLATFORM_OPTIONS[0],
    title: "اپلیکیشن موبایل",
    description: "ساخت روان و آماده انتشار در مارکت‌ها",
    chips: [
      { icon: Smartphone, label: "Android & iOS" },
      { icon: CreditCard, label: "درگاه و پیامک" },
      { icon: Bell, label: "نوتیفیکیشن" },
    ],
    span: "md:col-span-7",
  },
  {
    id: "web",
    icon: Globe,
    tag: "وب",
    scenario: PROJECT_SCENARIOS[1].value,
    platform: PLATFORM_OPTIONS[1],
    title: "وب‌سایت و پنل مدیریت",
    description: "سریع، سئومحور و متصل به اپلیکیشن",
    chips: [
      { icon: Search, label: "سئو و سرعت بالا" },
      { icon: Database, label: "داشبورد یکپارچه" },
    ],
    span: "md:col-span-5",
  },
  {
    id: "offline",
    icon: WifiOff,
    tag: "آفلاین",
    scenario: PROJECT_SCENARIOS[1].value,
    platform: PLATFORM_OPTIONS[2],
    title: "سامانه میدانی آفلاین",
    description: "کارکرد مطمئن در شرایط قطعی اینترنت",
    chips: [
      { icon: RefreshCw, label: "همگام‌سازی خودکار" },
      { icon: ShieldCheck, label: "حفظ داده‌ها" },
    ],
    span: "md:col-span-5",
  },
  {
    id: "upgrade",
    icon: Gauge,
    tag: "بهینه‌سازی",
    scenario: PROJECT_SCENARIOS[2].value,
    platform: PLATFORM_OPTIONS[3],
    title: "ارتقا و رفع باگ",
    description: "افزایش سرعت و تکمیل پروژه‌های نیمه‌کاره",
    chips: [
      { icon: Gauge, label: "بهینه‌سازی سرعت" },
      { icon: Sparkles, label: "نوسازی UI و کد" },
    ],
    span: "md:col-span-7",
  },
];

const COMPARISON_ITEMS = [
  { label: "ارتباط", studio: "مستقیم با سازنده", agency: "واسطه و مدیر فروش" },
  { label: "تحویل", studio: "دموی هفتگی واقعی", agency: "روند کند و اداری" },
  { label: "مالکیت", studio: "۱۰۰٪ سورس‌کد", agency: "شرایط پیچیده" },
  { label: "پشتیبانی", studio: "همراهی پس از لانچ", agency: "جابجایی نیرو" },
];

export function ServicesBento() {
  const { openOrderModal } = useQuickOrder();

  return (
    <section
      id="services"
      className="py-14 sm:py-16 border-b border-[#E7DDD2] studio-bg-mesh"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-2xl bg-[#C24927]/10 border border-[#C24927]/20 text-[#C24927] flex items-center justify-center shrink-0">
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl lg:text-[22px] font-bold text-[#1C1917] leading-[1.3]">
                چه می‌سازیم؟
              </h2>
              <p className="text-xs text-[#57534E]">۴ مسیر تخصصی برای محصول شما</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openOrderModal()}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/90 hover:bg-white border border-[#E7DDD2] px-4 py-2 min-h-[44px] text-xs font-bold text-[#1C1917] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            <span>مشاوره سریع</span>
            <ArrowLeft className="h-3.5 w-3.5 text-[#C24927]" />
          </button>
        </div>

        {/* Iconic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {BUSINESS_CAPABILITIES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.id}
                className={`group rounded-3xl bg-white/90 backdrop-blur-md border border-[#E7DDD2] hover:border-[#B84321]/45 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(28,25,23,0.12)] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-200 ${service.span}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="h-10 w-10 rounded-xl bg-[#F9EDE4] text-[#C24927] group-hover:bg-[#C24927] group-hover:text-white flex items-center justify-center transition-colors duration-200 shrink-0">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-[15px] font-bold text-[#1C1917] truncate">
                          {service.title}
                        </h3>
                        <p className="text-xs text-[#57534E] truncate">
                          {service.description}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-[#9A3412] bg-[#FAF2EB] px-2.5 py-1 rounded-full shrink-0">
                      {service.tag}
                    </span>
                  </div>

                  {/* Iconic Feature Chips instead of long bullets */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {service.chips.map((chip) => {
                      const ChipIcon = chip.icon;
                      return (
                        <span
                          key={chip.label}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] px-3 py-1.5 text-xs font-medium text-[#292524]"
                        >
                          <ChipIcon className="h-3.5 w-3.5 text-[#0F766E] shrink-0" />
                          <span>{chip.label}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E7DDD2] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      openOrderModal({
                        scenario: service.scenario,
                        platform: service.platform,
                        note: `نیازمندی من در زمینه «${service.title}» است.`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-bold text-[#B84321] hover:text-[#1C1917] transition-colors duration-200 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                  >
                    <span>ثبت سفارش</span>
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Ultra-Scannable 4-Card Comparison Strip */}
        <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-[#E7DDD2] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E7DDD2]">
            <span className="text-sm font-bold text-[#1C1917]">
              چرا استودیو مستقیم؟
            </span>
            <div className="flex items-center gap-4 text-[11px] font-bold">
              <span className="inline-flex items-center gap-1 text-[#0F766E]">
                <Check className="h-3.5 w-3.5" />
                استودیو مستقیم
              </span>
              <span className="inline-flex items-center gap-1 text-[#78716C]">
                <Minus className="h-3.5 w-3.5" />
                آژانس سنتی
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-x-reverse divide-[#E7DDD2]">
            {COMPARISON_ITEMS.map((item) => (
              <div
                key={item.label}
                className="pt-3 sm:pt-0 lg:px-5 first:pr-0 last:pl-0 border-t sm:border-t-0 border-[#E7DDD2] space-y-1.5"
              >
                <div className="text-[11px] font-bold text-[#57534E]">
                  {item.label}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1C1917]">
                  <Check className="h-3.5 w-3.5 text-[#0F766E] shrink-0" />
                  <span>{item.studio}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#78716C]">
                  <Minus className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.agency}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
