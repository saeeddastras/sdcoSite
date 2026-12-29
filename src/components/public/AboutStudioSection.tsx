"use client";

import * as React from "react";
import { ChevronDown, Award, Layers, Code2, UserCheck } from "lucide-react";
import type { SiteSettings } from "@prisma/client";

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

const STUDIO_FACTS = [
  { icon: Award, value: "۶+ سال", label: "تجربه ساخت" },
  { icon: Layers, value: "مرحله‌ای", label: "دموی هفتگی" },
  { icon: Code2, value: "۱۰۰٪", label: "مالکیت کد" },
];

export function AboutStudioSection({ settings }: AboutStudioSectionProps) {
  const [showLongBio, setShowLongBio] = React.useState(false);
  const portraitSrc = settings.heroImageUrl || "/images/founder-brand.jpg";

  return (
    <section
      id="about"
      className="py-14 sm:py-16 border-b border-[#E7DDD2] studio-bg-clean"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-[#E7DDD2] p-6 sm:p-8 warm-shadow grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Compact Portrait */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[260px]">
              <div className="aspect-[4/4.5] w-full rounded-2xl overflow-hidden bg-[#F3ECE2] border border-[#E7DDD2]">
                <img
                  src={portraitSrc}
                  alt={settings.brandName}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs px-1">
                <span className="font-bold text-[#1C1917]">{settings.brandName}</span>
                <span dir="ltr" className="font-semibold text-[#9A3412]">
                  Flutter · Next.js
                </span>
              </div>
            </div>
          </div>

          {/* Iconic Bio & Quick Facts */}
          <div className="lg:col-span-8 space-y-4 min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="h-9 w-9 rounded-xl bg-[#F9EDE4] text-[#C24927] flex items-center justify-center shrink-0">
                <UserCheck className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-lg sm:text-xl lg:text-[22px] font-bold text-[#1C1917] leading-snug">
                  همکاری مستقیم با سازنده
                </h2>
                <span className="text-xs text-[#57534E]">بدون واسطه و لایه‌های اداری</span>
              </div>
            </div>

            <p className="text-xs sm:text-[13px] text-[#57534E] leading-7 max-w-2xl">
              {renderWithBdi(settings.shortBio)}
            </p>

            {settings.longBio && (
              <div>
                <button
                  type="button"
                  aria-expanded={showLongBio}
                  aria-controls="studio-long-bio"
                  onClick={() => setShowLongBio((v) => !v)}
                  className="inline-flex items-center gap-1 min-h-[40px] text-xs font-bold text-[#B84321] hover:text-[#1C1917] transition-colors duration-200 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                >
                  <span>{showLongBio ? "بستن توضیحات" : "توضیحات بیشتر"}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      showLongBio ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {showLongBio && (
                  <p
                    id="studio-long-bio"
                    className="mt-2 pt-3 border-t border-[#E7DDD2] text-xs sm:text-[13px] text-[#44403C] leading-7 max-w-2xl"
                  >
                    {renderWithBdi(settings.longBio)}
                  </p>
                )}
              </div>
            )}

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E7DDD2] tabular-nums">
              {STUDIO_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div key={fact.label} className="flex items-center gap-2.5">
                    <span className="h-9 w-9 rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] text-[#0F766E] hidden sm:flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-bold text-[#1C1917]">
                        {fact.value}
                      </div>
                      <div className="text-[11px] text-[#57534E] truncate">
                        {fact.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
