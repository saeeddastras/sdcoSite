"use client";

import * as React from "react";
import Link from "next/link";

const JOURNEY_STEPS = [
  { id: "about", label: "ایده و شروع" },
  { id: "services", label: "چه می‌سازیم" },
  { id: "portfolio", label: "نمونه‌کارها" },
  { id: "journey", label: "مسیر همکاری" },
  { id: "faq", label: "سوالات رایج" },
  { id: "contact", label: "ثبت سفارش" },
];

export function IdeaToMarketRail() {
  const [activeId, setActiveId] = React.useState("about");

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    for (const step of JOURNEY_STEPS) {
      const el = document.getElementById(step.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="مسیر از ایده تا مارکت"
      className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-1.5 rounded-2xl bg-white/90 backdrop-blur-md border border-[#E7DDD2] p-2.5 shadow-[0_12px_36px_-12px_rgba(28,25,23,0.12)]"
    >
      {JOURNEY_STEPS.map((step, index) => {
        const isActive = activeId === step.id;
        return (
          <Link
            key={step.id}
            href={`#${step.id}`}
            className={`group flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
              isActive
                ? "bg-[#E54D32]/12 text-[#D13E24] border border-[#E54D32]/30"
                : "text-[#6B7280] hover:text-[#111827] border border-transparent"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full transition-all ${
                isActive ? "bg-[#E54D32] scale-125" : "bg-[#D6CFC4] group-hover:bg-[#6B7280]"
              }`}
            />
            <span>
              {index + 1}. {step.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
