"use client";

import * as React from "react";
import { ChevronDown, HelpCircle, ArrowLeft } from "lucide-react";
import type { FaqItem } from "@prisma/client";
import { useQuickOrder } from "@/components/public/QuickOrderModal";

interface FaqTestimonialsSectionProps {
  faqs: FaqItem[];
}

export function FaqTestimonialsSection({ faqs }: FaqTestimonialsSectionProps) {
  const { openOrderModal } = useQuickOrder();
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  const [showAll, setShowAll] = React.useState(false);

  if (faqs.length === 0) {
    return null;
  }

  const visibleFaqs = showAll ? faqs : faqs.slice(0, 4);
  const hasMore = faqs.length > 4;

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-16 sm:py-20 border-b border-[#E7DDD2] studio-bg-mesh"
    >
      <div className="mx-auto max-w-[1380px] px-3 sm:px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-11 w-11 rounded-2xl bg-[#FDF2EE] border border-[#ECCFBC] text-[#E54D32] flex items-center justify-center shrink-0">
                <HelpCircle className="h-5 w-5" />
              </span>
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold text-[#111827] leading-[1.35]">
                  سوالات متداول
                </h2>
                <p className="text-sm text-[#4B5563]">پاسخ کوتاه به پرسش‌های رایج</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  openOrderModal({
                    stageId: "just-explore",
                    note: "سوال دیگری پیش از شروع پروژه دارم و مایل به گفتگوی کوتاه هستم.",
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#FAF6F0] border border-[#E7DDD2] hover:border-[#D13E24]/50 px-5 py-2.5 min-h-[44px] text-sm font-bold text-[#111827] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
              >
                <span>سوال دیگری دارید؟ مستقیم بپرسید</span>
                <ArrowLeft className="h-4 w-4 text-[#E54D32]" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {visibleFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const buttonId = `faq-button-${faq.id}`;
              const panelId = `faq-panel-${faq.id}`;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? "bg-white border-[#D13E24]/45"
                      : "bg-white/90 border-[#E7DDD2] hover:bg-white"
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-3.5 min-h-[48px] text-right cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
                  >
                    <span className="text-sm sm:text-[15px] font-bold text-[#111827] leading-[1.5]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#D13E24]" : "text-[#4B5563]"
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 pb-4 text-sm text-[#4B5563] leading-[1.8] border-t border-[#E7DDD2] pt-3 max-w-[56ch]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}

            {hasMore && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-sm font-bold text-[#B43820] hover:text-[#111827] transition-colors duration-200 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
                >
                  <span>{showAll ? "نمایش کمتر" : "مشاهده همه سوالات"}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      showAll ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
