"use client";

import { Quote, MessageSquare, Layers, Rocket } from "lucide-react";
import type { Testimonial } from "@prisma/client";
import { Badge } from "@/components/ui/Badge";

interface TestimonialsStripProps {
  testimonials: Testimonial[];
}

const STEPS = [
  {
    num: "۰۱",
    icon: MessageSquare,
    title: "مشاوره رایگان و برآورد شفاف",
    desc: "نیاز کسب‌وکارتان را بررسی می‌کنیم و زمان‌بندی مرحله‌ای و هزینه دقیق را پیش از شروع مشخص می‌کنیم.",
  },
  {
    num: "۰۲",
    icon: Layers,
    title: "طراحی و تحویل مرحله‌ای (Demo)",
    desc: "در پایان هر فاز نسخه قابل تست اپلیکیشن و وب را می‌بینید تا کنترل ۱۰۰٪ روی کیفیت داشته باشید.",
  },
  {
    num: "۰۳",
    icon: Rocket,
    title: "انتشار در مارکت‌ها و پشتیبانی",
    desc: "انتشار کامل در کافه‌بازار، مایکت، گوگل‌پلی و سرور وب همراه با تحویل سورس‌کد و پشتیبانی فنی.",
  },
];

export function TestimonialsStrip({ testimonials }: TestimonialsStripProps) {
  return (
    <section className="py-20 sm:py-24 border-b border-white/10">
      <div className="mx-auto max-w-[1380px] px-3 sm:px-5 space-y-16">
        {/* Compact 3-Step Client Process (Commercial, Not Resume!) */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="indigo" className="mb-3">
              فرآیند ساده و بدون ریسک
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              پروژه شما در ۳ گام شفاف به محصول واقعی تبدیل می‌شود
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-2xl bg-[#111116] border border-white/10 p-6 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="h-10 w-10 rounded-xl bg-indigo-500/15 border border-indigo-400/25 flex items-center justify-center text-indigo-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-2xl font-extrabold text-white/10">{step.num}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-7">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Client Endorsements */}
        {testimonials.length > 0 && (
          <div>
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <Badge variant="emerald" className="mb-2">
                  تجربه کارفرمایان
                </Badge>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  چرا کسب‌وکارها و تیم‌های محصول به ما اعتماد می‌کنند؟
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {testimonials.map((item) => (
                <figure
                  key={item.id}
                  className="rounded-2xl bg-[#111116] border border-white/10 p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <Quote className="h-6 w-6 text-indigo-400/50 mb-3" />
                    <blockquote className="text-sm sm:text-[15px] text-zinc-200 leading-8">
                      «{item.quote}»
                    </blockquote>
                  </div>
                  <figcaption className="flex items-center gap-3 pt-4 border-t border-white/10">
                    {item.avatarUrl ? (
                      <img
                        src={item.avatarUrl}
                        alt={item.authorName}
                        className="h-10 w-10 rounded-full object-cover border border-white/15"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-sm font-bold text-indigo-300">
                        {item.authorName.slice(0, 1)}
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-bold text-white">{item.authorName}</div>
                      <div className="text-xs text-zinc-400">{item.authorRole}</div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
