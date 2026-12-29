"use client";

import * as React from "react";
import { ChevronDown, Quote, MessageSquareQuote, HelpCircle } from "lucide-react";
import type { FaqItem, Testimonial } from "@prisma/client";

interface FaqTestimonialsSectionProps {
  faqs: FaqItem[];
  testimonials: Testimonial[];
}

export function FaqTestimonialsSection({
  faqs,
  testimonials,
}: FaqTestimonialsSectionProps) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-14 sm:py-16 border-b border-[#E7DDD2] studio-bg-clean"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
        {testimonials.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-9 w-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                <MessageSquareQuote className="h-4 w-4" />
              </span>
              <h2 className="text-lg sm:text-xl lg:text-[22px] font-bold text-[#1C1917]">
                دیدگاه کارفرمایان
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testimonials.map((item) => (
                <figure
                  key={item.id}
                  className="rounded-3xl bg-white/90 backdrop-blur-md border border-[#E7DDD2] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <Quote className="h-4 w-4 text-[#D95D39]/60 shrink-0 mt-1" />
                    <blockquote className="text-xs sm:text-[13px] text-[#292524] leading-7">
                      {item.quote}
                    </blockquote>
                  </div>
                  <figcaption className="flex items-center gap-2.5 pt-3 border-t border-[#E7DDD2]">
                    {item.avatarUrl ? (
                      <img
                        src={item.avatarUrl}
                        alt={item.authorName}
                        loading="lazy"
                        decoding="async"
                        className="h-9 w-9 rounded-full object-cover border border-[#E7DDD2] shrink-0"
                      />
                    ) : (
                      <div className="h-9 w-9 rounded-full bg-[#F9EDE4] border border-[#ECCFBC] flex items-center justify-center text-xs font-bold text-[#9A3412] shrink-0">
                        {item.authorName.slice(0, 1)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#1C1917] truncate">
                        {item.authorName}
                      </div>
                      <div className="text-[11px] text-[#57534E] truncate">
                        {item.authorRole}
                      </div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {faqs.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 flex items-center gap-3">
              <span className="h-9 w-9 rounded-xl bg-[#F9EDE4] border border-[#ECCFBC] text-[#C24927] flex items-center justify-center shrink-0">
                <HelpCircle className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-lg sm:text-xl lg:text-[22px] font-bold text-[#1C1917]">
                  سوالات متداول
                </h2>
                <p className="text-xs text-[#57534E]">پاسخ کوتاه به پرسش‌های رایج</p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-2">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                const buttonId = `faq-button-${faq.id}`;
                const panelId = `faq-panel-${faq.id}`;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl border transition-colors duration-200 ${
                      isOpen
                        ? "bg-white border-[#B84321]/45 shadow-sm"
                        : "bg-white/80 border-[#E7DDD2] hover:bg-white"
                    }`}
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-3.5 min-h-[48px] text-right cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                    >
                      <span className="text-xs sm:text-sm font-bold text-[#1C1917] leading-6">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#B84321]" : "text-[#57534E]"
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-5 pb-4 text-xs sm:text-[13px] text-[#57534E] leading-7 border-t border-[#E7DDD2] pt-3 max-w-2xl"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
