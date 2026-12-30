"use client";

import * as React from "react";
import {
  Globe,
  Smartphone,
  Layers,
  ArrowLeft,
  Check,
  Compass,
  MessageCircleQuestion,
  ShoppingBag,
  CalendarCheck,
  Search,
  SlidersHorizontal,
  WifiOff,
  Bell,
  Store,
  ReceiptText,
  Users,
  RefreshCw,
  Gauge,
} from "lucide-react";
import { useQuickOrder } from "@/components/public/QuickOrderModal";
import {
  ORDER_PRODUCTS,
  UNSURE_PLATFORM_OPTION,
  type OrderStageId,
} from "@/lib/scenarios";

const CUSTOM_ORDER_SERVICES: Array<{
  id: string;
  icon: typeof Globe;
  title: string;
  subtitle: string;
  features: Array<{ icon: typeof ShoppingBag; label: string }>;
  ctaLabel: string;
  stageId: OrderStageId;
  product: string;
  note: string;
}> = [
  {
    id: "website",
    icon: Globe,
    title: "طراحی وب‌سایت و فروشگاه",
    subtitle: "حضور در گوگل، معرفی خدمات و فروش یا نوبت‌دهی آنلاین.",
    features: [
      { icon: ShoppingBag, label: "فروشگاه با درگاه پرداخت" },
      { icon: CalendarCheck, label: "نوبت‌دهی و رزرو آنلاین" },
      { icon: Search, label: "دیده شدن در گوگل" },
      { icon: SlidersHorizontal, label: "پنل مدیریت ساده فارسی" },
    ],
    ctaLabel: "سفارش سایت",
    stageId: "grow-business",
    product: ORDER_PRODUCTS[0],
    note: "قصد سفارش طراحی وب‌سایت اختصاصی برای کسب‌وکارم را دارم.",
  },
  {
    id: "mobile-app",
    icon: Smartphone,
    title: "ساخت اپلیکیشن موبایل",
    subtitle: "اپلیکیشن اختصاصی با برند شما برای مشتری یا تیم کاری.",
    features: [
      { icon: Smartphone, label: "اندروید و آیفون یکجا" },
      { icon: WifiOff, label: "کارکرد حتی بدون اینترنت" },
      { icon: Bell, label: "اعلان و پیام برای مشتری" },
      { icon: Store, label: "انتشار در بازار و مایکت" },
    ],
    ctaLabel: "سفارش اپلیکیشن",
    stageId: "grow-business",
    product: ORDER_PRODUCTS[1],
    note: "قصد سفارش ساخت اپلیکیشن موبایل اختصاصی را دارم.",
  },
  {
    id: "custom-system",
    icon: Layers,
    title: "سیستم اختصاصی و ارتقا",
    subtitle: "نظم‌دهی کارها به جای اکسل یا تکمیل پروژه‌های نیمه‌کاره.",
    features: [
      { icon: ReceiptText, label: "فاکتور، انبار و حسابداری" },
      { icon: Users, label: "باشگاه و مدیریت مشتریان" },
      { icon: RefreshCw, label: "اتصال هم‌زمان سایت و اپ" },
      { icon: Gauge, label: "رفع باگ و افزایش سرعت" },
    ],
    ctaLabel: "سفارش سیستم",
    stageId: "organize-system",
    product: ORDER_PRODUCTS[2],
    note: "نیاز به ساخت سیستم اختصاصی یا تکمیل پروژه فعلی‌ام دارم.",
  },
];

const CUSTOM_GUARANTEES = [
  {
    title: "دقیقاً مطابق کار خودتان",
    desc: "مطابق روال واقعی کسب‌وکار شما",
  },
  {
    title: "بدون نیاز به دانش فنی",
    desc: "همراهی و توضیح به زبان ساده",
  },
  {
    title: "تحویل مرحله‌ای و شفاف",
    desc: "تست هفتگی نسخه واقعی محصول",
  },
  {
    title: "مالکیت ۱۰۰٪ و آموزش",
    desc: "تحویل کامل کد و آموزش پنل",
  },
];

export function ServicesBento() {
  const { openOrderModal } = useQuickOrder();

  return (
    <section
      id="services"
      className="scroll-mt-24 py-16 sm:py-20 border-b border-[#E7DDD2] studio-bg-mesh"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-11 w-11 rounded-2xl bg-[#C24927]/10 border border-[#C24927]/20 text-[#C24927] flex items-center justify-center shrink-0">
              <Compass className="h-5 w-5" />
            </span>
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917] leading-[1.35]">
                چه می‌سازم؟
              </h2>
              <p className="text-sm text-[#57534E] leading-[1.6] text-pretty">
                محصول آماده نمی‌فروشم؛ سایت، اپلیکیشن یا سیستم را به سفارش خودتان می‌سازم
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              openOrderModal({
                stageId: "just-explore",
                product: UNSURE_PLATFORM_OPTION,
                note: "هیچ آشنایی فنی ندارم و می‌خواهم راهنمایی‌ام کنید از کجا شروع کنم.",
              })
            }
            className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#FAF6F0] border border-[#E7DDD2] hover:border-[#B84321]/45 px-5 py-2.5 min-h-[44px] text-sm font-bold text-[#1C1917] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            <MessageCircleQuestion className="h-4 w-4 text-[#C24927] shrink-0" />
            <span>نمی‌دانم از کجا شروع کنم</span>
          </button>
        </div>

        {/* Asymmetric Layout: Solo Guide Anchor (5 cols) + 3 Comprehensive Cards (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Right Column (RTL Start): Custom-Built Clarity & Small Business Guide */}
          <div className="lg:col-span-5 rounded-3xl bg-[#1C1917] text-[#FAF6F0] p-6 sm:p-8 flex flex-col justify-between gap-6 border border-[#292524]">
            <div className="space-y-4">
              <div className="text-xs font-bold text-[#FBBF24]">
                طراحی و ساخت ۱۰۰٪ سفارشی
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-white leading-[1.5] text-balance">
                کسب‌وکارتان آماده آنلاین شدن است، اما نمی‌دانید چه چیزی سفارش دهید؟
              </h3>

              <p className="text-sm text-[#E7DDD2] leading-[1.8] text-pretty">
                اینجا قالب یا نرم‌افزار آماده به شما تحویل داده نمی‌شود. کافی است به
                زبان ساده بگویید کسب‌وکارتان چطور کار می‌کند تا دقیقاً همان سیستم یا
                سایتی را بسازم که به دردتان می‌خورد.
              </p>

              <ul className="space-y-3 pt-4 border-t border-white/15">
                <li className="flex items-start gap-2.5 text-sm text-[#FAF6F0] leading-[1.75]">
                  <Check className="h-4 w-4 text-[#FBBF24] shrink-0 mt-1" />
                  <span>
                    <strong className="font-bold text-white">اول گوش می‌دهم:</strong> بدون
                    اصطلاحات فنی، نیاز واقعی کارتان را بررسی می‌کنم.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-[#FAF6F0] leading-[1.75]">
                  <Check className="h-4 w-4 text-[#FBBF24] shrink-0 mt-1" />
                  <span>
                    <strong className="font-bold text-white">پیشنهاد به اندازه نیاز:</strong> امکانات
                    اضافی و پرهزینه تحمیل نمی‌کنم.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-[#FAF6F0] leading-[1.75]">
                  <Check className="h-4 w-4 text-[#FBBF24] shrink-0 mt-1" />
                  <span>
                    <strong className="font-bold text-white">مخصوص برند شما:</strong> طراحی
                    و پنل مدیریت با نام و ساختار کسب‌وکار خودتان ساخته می‌شود.
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-white/15">
              <button
                type="button"
                onClick={() =>
                  openOrderModal({
                    stageId: "just-explore",
                    product: UNSURE_PLATFORM_OPTION,
                    note: "کسب‌وکارم را می‌خواهم آنلاین و منظم کنم؛ برای انتخاب بهترین مسیر راهنمایی می‌خواهم.",
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C24927] hover:bg-[#A93C1E] text-white font-bold text-sm px-6 py-3 min-h-[48px] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                <span>درخواست مشاوره رایگان و شفاف</span>
                <ArrowLeft className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Left Column (RTL End): 3 Comprehensive & Concise Iconic Cards */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            {CUSTOM_ORDER_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.id}
                  className="group rounded-3xl bg-white border border-[#E7DDD2] hover:border-[#B84321]/45 p-5 transition-colors duration-200 flex flex-col justify-between gap-3.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="h-10 w-10 rounded-xl bg-[#FAF2EB] text-[#C24927] group-hover:bg-[#C24927] group-hover:text-white flex items-center justify-center transition-colors duration-200 shrink-0">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-[#1C1917] leading-[1.35]">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-[#57534E] leading-[1.6]">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openOrderModal({
                          stageId: service.stageId,
                          product: service.product,
                          note: service.note,
                        })
                      }
                      className="group/btn w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[#C24927] hover:bg-[#A93C1E] active:scale-[0.98] text-xs font-bold text-white transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] focus-visible:ring-offset-2"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:-translate-x-0.5 shrink-0" />
                    </button>
                  </div>

                  {/* 4 Clean Iconic Single-Line Features */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 pt-3.5 border-t border-[#E7DDD2]">
                    {service.features.map((feat) => {
                      const FeatIcon = feat.icon;
                      return (
                        <li
                          key={feat.label}
                          className="flex items-center gap-2.5 text-[13px] font-medium text-[#292524] min-w-0"
                        >
                          <FeatIcon className="h-4 w-4 text-[#0F766E] shrink-0" />
                          <span className="truncate">{feat.label}</span>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Guarantee Bar */}
        <div className="rounded-3xl bg-white border border-[#E7DDD2] p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0">
            {CUSTOM_GUARANTEES.map((item) => (
              <div
                key={item.title}
                className="pt-4 first:pt-0 sm:pt-0 border-t first:border-t-0 sm:border-t-0 border-[#E7DDD2] lg:border-l lg:last:border-l-0 lg:border-[#E7DDD2] lg:px-6 lg:first:pr-0 lg:last:pl-0 space-y-1.5"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#1C1917] leading-[1.4]">
                  <Check className="h-4 w-4 text-[#0F766E] shrink-0" />
                  <span>{item.title}</span>
                </div>
                <p className="text-xs text-[#57534E] leading-[1.6] lg:whitespace-nowrap">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
