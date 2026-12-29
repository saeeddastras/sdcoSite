"use client";

import Link from "next/link";
import { ArrowUpLeft, TrendingUp, ArrowLeft, FolderKanban } from "lucide-react";
import type { Project } from "@prisma/client";
import { parseTechStack } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { useQuickOrder } from "@/components/public/QuickOrderModal";
import { PLATFORM_OPTIONS, PROJECT_SCENARIOS } from "@/lib/scenarios";

interface PortfolioSectionProps {
  projects: Project[];
}

const DEFAULT_STUDIO_IMAGES = [
  "/images/project-sfa.jpg",
  "/images/project-saas.jpg",
  "/images/project-finance.jpg",
];

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  const { openOrderModal } = useQuickOrder();

  return (
    <section
      id="portfolio"
      className="py-14 sm:py-16 border-b border-[#E7DDD2] studio-bg-clean"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-2xl bg-[#0F766E]/10 border border-[#0F766E]/20 text-[#0F766E] flex items-center justify-center shrink-0">
              <FolderKanban className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl lg:text-[22px] font-bold text-[#1C1917] leading-[1.3]">
                پروژه‌های منتخب
              </h2>
              <p className="text-xs text-[#57534E]">محصولات واقعی در دست کاربران</p>
            </div>
          </div>
          <Badge variant="cyan" className="tabular-nums">
            {projects.length} پروژه فعال
          </Badge>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-3xl bg-white/85 backdrop-blur-md border border-[#E7DDD2] p-8 text-center space-y-4">
            <p className="text-sm font-bold text-[#1C1917]">
              نمونه‌کارها در حال به‌روزرسانی هستند
            </p>
            <button
              type="button"
              onClick={() => openOrderModal({ scenario: PROJECT_SCENARIOS[3].value })}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C24927] hover:bg-[#A93C1E] text-white font-bold text-xs px-5 py-2.5 min-h-[44px] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
            >
              <span>درخواست دمو</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project, idx) => {
              const stack = parseTechStack(project.techStack).slice(0, 3);
              const fallbackImage =
                DEFAULT_STUDIO_IMAGES[idx % DEFAULT_STUDIO_IMAGES.length];
              const imageSrc = project.coverImage || fallbackImage;

              return (
                <article
                  key={project.id}
                  className="group flex flex-col rounded-3xl bg-white/90 backdrop-blur-md border border-[#E7DDD2] overflow-hidden hover:border-[#B84321]/45 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(28,25,23,0.12)] transition-all duration-200"
                >
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden border-b border-[#E7DDD2] bg-[#F3ECE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B84321]"
                  >
                    <img
                      src={imageSrc}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex flex-wrap gap-1.5 mb-2.5" dir="ltr">
                      {stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF6F0] border border-[#E7DDD2] text-[#57534E]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-sm sm:text-[15px] font-bold text-[#1C1917] mb-1.5 leading-snug group-hover:text-[#B84321] transition-colors duration-200 line-clamp-1">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-xs text-[#57534E] leading-6 mb-4 line-clamp-1">
                      {project.summary}
                    </p>

                    <div className="mt-auto pt-3 border-t border-[#E7DDD2] mb-4 flex items-center gap-2">
                      <TrendingUp className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                      <p className="text-xs font-semibold text-emerald-900 line-clamp-1 tabular-nums">
                        {project.result}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-[#1C1917] hover:bg-[#C24927] text-white py-2 px-3 min-h-[44px] text-xs font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                      >
                        <span>مشاهده</span>
                        <ArrowUpLeft className="h-3.5 w-3.5" />
                      </Link>

                      <button
                        type="button"
                        onClick={() =>
                          openOrderModal({
                            scenario: PROJECT_SCENARIOS[1].value,
                            platform: PLATFORM_OPTIONS[0],
                            note: `سلام، قصد سفارش پروژه‌ای مشابه «${project.title}» را دارم.`,
                          })
                        }
                        className="inline-flex items-center justify-center rounded-xl bg-[#FAF6F0] hover:bg-[#EFE6DC] border border-[#E7DDD2] py-2 px-3.5 min-h-[44px] text-xs font-bold text-[#B84321] hover:text-[#1C1917] transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                      >
                        سفارش مشابه
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
