"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronDown,
  Award,
  Layers,
  Code2,
  UserCheck,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  SlidersHorizontal,
  ArrowLeft,
  Send,
  MessageCircle,
  Phone,
  Linkedin,
  Github,
} from "lucide-react";
import type { SiteSettings } from "@prisma/client";
import { useQuickOrder } from "@/components/public/QuickOrderModal";

interface AboutStudioSectionProps {
  settings: SiteSettings;
}

function renderWithBdi(text: string) {
  const parts = text.split(/([A-Za-z][A-Za-z0-9.+/-]*(?:[\s/+:-]+[A-Za-z0-9.+/-]+)*)/g);
  return parts.map((part, idx) =>
    /^[A-Za-z]/.test(part) ? (
      <bdi key={idx} dir="ltr" className="font-semibold text-[#1C1917]">
        {part}
      </bdi>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

const DIRECT_BENEFITS = [
  {
    icon: MessageSquareText,
    title: "گفتگوی مستقیم با سازنده",
    desc: "از جلسه اول تا طراحی، ساخت و پشتیبانی، مستقیماً با خود من در ارتباطید؛ نه مدیر فروش و نه واسطه‌های اداری.",
  },
  {
    icon: Sparkles,
    title: "همراهی شفاف به زبان ساده",
    desc: "حتی اگر هیچ آشنایی فنی ندارید، گزینه‌ها را ساده توضیح می‌دهم و هر هفته نسخه واقعی را روی گوشی یا وب تست می‌کنید.",
  },
  {
    icon: SlidersHorizontal,
    title: "ساخت اختصاصی به اندازه نیاز شما",
    desc: "امکانات اضافی و هزینه‌ساز تحمیل نمی‌شود؛ سایت یا سیستم دقیقاً طبق روال واقعی کسب‌وکارتان ساخته می‌شود.",
  },
  {
    icon: ShieldCheck,
    title: "مالکیت کامل و بدون وابستگی",
    desc: "کدها، دامنه و تمام اطلاعات پروژه ۱۰۰٪ متعلق به کسب‌وکار شماست و کار با پنل را کامل آموزش می‌دهم.",
  },
];

const STUDIO_FACTS = [
  { icon: Award, value: "۱۰+ سال", label: "تجربه ساخت" },
  { icon: Layers, value: "هفتگی", label: "دمو و تست واقعی" },
  { icon: Code2, value: "۱۰۰٪", label: "مالکیت کد" },
];

export function AboutStudioSection({ settings }: AboutStudioSectionProps) {
  const { openOrderModal } = useQuickOrder();
  const [showLongBio, setShowLongBio] = React.useState(false);

  return (
    <section
      id="about"
      className="scroll-mt-24 py-16 sm:py-20 border-b border-[#E7DDD2] studio-bg-clean"
    >
      <div className="mx-auto max-w-[1380px] px-3 sm:px-5 space-y-8">
        {/* Section Header */}
        <div className="flex items-center gap-3">
          <span className="h-11 w-11 rounded-2xl bg-[#FDF2EE] border border-[#E54D32]/20 text-[#E54D32] flex items-center justify-center shrink-0">
            <UserCheck className="h-5 w-5" />
          </span>
          <div className="min-w-0 space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111827] leading-[1.35]">
              درباره من
            </h2>
            <p className="text-sm text-[#4B5563] leading-[1.6]">
              همکاری مستقیم و بدون واسطه برای ساخت سایت، اپلیکیشن و سیستم اختصاصی شما
            </p>
          </div>
        </div>

        {/* RTL Grid: Intro Card on Right (First child) + Benefits on Left (Second child) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Right Column (RTL Start): Framed Card with Studio Photo & Personal Summary */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-[#E7DDD2] shadow-[0_8px_30px_rgba(0,0,0,0.03)] overflow-hidden">
              <div className="relative aspect-[16/10] w-full bg-[#F6EFE6] border-b border-[#E7DDD2] overflow-hidden">
                <img
                  src="/images/hero-studio.jpg"
                  alt={`محیط کار و طراحی وب‌سایت و اپلیکیشن موبایل ${settings.brandName}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-base font-bold text-[#111827]">
                      {settings.brandName}
                    </div>
                    <span className="text-xs font-bold text-[#B43820] bg-[#FDF2EE] border border-[#E54D32]/20 px-3 py-1 rounded-full">
                      سایت، اپلیکیشن و سیستم اختصاصی
                    </span>
                  </div>
                  <p className="text-sm text-[#4B5563] leading-[1.6]">
                    طراحی و ساخت محصولات دیجیتال متناسب با نیاز واقعی کسب‌وکار
                  </p>
                </div>

                {/* Personal Summary */}
                <div className="pt-4 border-t border-[#E7DDD2] space-y-2">
                  <p className="text-[15px] text-[#334155] leading-[1.85] text-pretty">
                    {renderWithBdi(settings.shortBio)}
                  </p>

                  {settings.longBio && (
                    <div>
                      <button
                        type="button"
                        aria-expanded={showLongBio}
                        aria-controls="studio-long-bio"
                        onClick={() => setShowLongBio((v) => !v)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold text-[#D13E24] hover:text-[#111827] transition-colors duration-200 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
                      >
                        <span>{showLongBio ? "بستن معرفی کامل" : "ادامه معرفی و سوابق"}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            showLongBio ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {showLongBio && (
                        <p
                          id="studio-long-bio"
                          className="mt-2 pt-3 border-t border-[#E7DDD2] text-sm text-[#4B5563] leading-[1.8] text-pretty"
                        >
                          {renderWithBdi(settings.longBio)}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E7DDD2] tabular-nums">
                  {STUDIO_FACTS.map((fact) => {
                    const Icon = fact.icon;
                    return (
                      <div key={fact.label} className="space-y-1">
                        <div className="flex items-center gap-1.5 text-[#0F766E]">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span className="text-base font-bold text-[#111827]">
                            {fact.value}
                          </span>
                        </div>
                        <div className="text-xs text-[#4B5563] leading-tight">
                          {fact.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Left Column (RTL End): Collaboration Benefits & Actions */}
          <div className="lg:col-span-7 space-y-6 min-w-0">
            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-bold text-[#111827] leading-[1.4]">
                مزایای همکاری مستقیم با من
              </h3>
              <p className="text-sm sm:text-[15px] text-[#4B5563] leading-[1.8] max-w-2xl text-pretty">
                اینجا خبری از پیچیدگی شرکت‌های شلوغ یا پکیج‌های آماده نیست؛ کار را
                گام‌به‌گام، شفاف و دقیقاً متناسب با شرایط کسب‌وکار خودتان پیش می‌بریم.
              </p>
            </div>

            <ul className="divide-y divide-[#E7DDD2] border-y border-[#E7DDD2]">
              {DIRECT_BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="py-4 flex items-start gap-3.5">
                    <Icon className="h-5 w-5 text-[#E54D32] shrink-0 mt-0.5" />
                    <div className="min-w-0 space-y-1">
                      <h4 className="text-sm sm:text-[15px] font-bold text-[#111827] leading-[1.4]">
                        {item.title}
                      </h4>
                      <p className="text-sm text-[#4B5563] leading-[1.75] text-pretty">{item.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            {(settings.telegramUrl ||
              settings.whatsappUrl ||
              settings.phone ||
              settings.linkedinUrl ||
              settings.githubUrl) && (
              <div className="space-y-3">
                <div className="text-sm font-bold text-[#4B5563]">
                  راه‌های ارتباط مستقیم:
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  {settings.telegramUrl && (
                    <a
                      href={settings.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 py-2 min-h-[44px] text-sm font-bold text-[#111827] hover:text-[#D13E24] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32] rounded-lg"
                    >
                      <Send className="h-4 w-4 text-[#E54D32]" />
                      <span>تلگرام</span>
                    </a>
                  )}
                  {settings.whatsappUrl && (
                    <a
                      href={settings.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 py-2 min-h-[44px] text-sm font-bold text-[#111827] hover:text-emerald-700 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32] rounded-lg"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-700" />
                      <span>واتساپ</span>
                    </a>
                  )}
                  {settings.phone && (
                    <a
                      href={`tel:${settings.phone}`}
                      className="inline-flex items-center gap-2 py-2 min-h-[44px] text-sm font-bold text-[#111827] hover:text-[#0F766E] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32] rounded-lg"
                    >
                      <Phone className="h-4 w-4 text-[#0F766E]" />
                      <span dir="ltr" className="tabular-nums">
                        {settings.phone}
                      </span>
                    </a>
                  )}
                  {settings.linkedinUrl && (
                    <a
                      href={settings.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="لینکدین"
                      className="inline-flex items-center gap-2 py-2 min-h-[44px] text-sm font-bold text-[#111827] hover:text-[#D13E24] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32] rounded-lg"
                    >
                      <Linkedin className="h-4 w-4 text-[#4B5563]" />
                      <span>لینکدین</span>
                    </a>
                  )}
                  {settings.githubUrl && (
                    <a
                      href={settings.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="گیت‌هاب"
                      className="inline-flex items-center gap-2 py-2 min-h-[44px] text-sm font-bold text-[#111827] hover:text-[#D13E24] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32] rounded-lg"
                    >
                      <Github className="h-4 w-4 text-[#4B5563]" />
                      <span>گیت‌هاب</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E7DDD2]">
              <button
                type="button"
                onClick={() =>
                  openOrderModal({
                    stageId: "just-explore",
                    note: "سلام، بعد از خواندن بخش درباره من مایل به گفتگوی مستقیم درباره پروژه‌ام هستم.",
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D13E24] hover:bg-[#B8321B] text-white font-bold text-sm px-6 py-3 min-h-[48px] shadow-[0_8px_20px_rgba(229,77,50,0.22)] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827]"
              >
                <span>گفتگوی مستقیم درباره پروژه</span>
                <ArrowLeft className="h-4 w-4 shrink-0" />
              </button>

              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#FAF6F0] border border-[#E7DDD2] hover:border-[#D6CFC4] px-6 py-3 min-h-[48px] text-sm font-bold text-[#111827] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
              >
                <span>ببینید چه می‌سازم</span>
                <ArrowLeft className="h-4 w-4 text-[#E54D32]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
