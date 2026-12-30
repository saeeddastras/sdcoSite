"use client";

import Link from "next/link";
import { ArrowUpLeft, TrendingUp, ArrowLeft, FolderKanban } from "lucide-react";
import type { Project } from "@prisma/client";
import { parseTechStack, toPersianDigits } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { useQuickOrder } from "@/components/public/QuickOrderModal";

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
      className="scroll-mt-24 py-16 sm:py-20 border-b border-[#E7DDD2] studio-bg-clean"
    >
      <div className="mx-auto max-w-[1380px] px-3 sm:px-5 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-11 w-11 rounded-2xl bg-[#0F766E]/10 border border-[#0F766E]/20 text-[#0F766E] flex items-center justify-center shrink-0">
              <FolderKanban className="h-5 w-5" />
            </span>
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#111827] leading-[1.35]">
                پروژه‌های منتخب
              </h2>
              <p className="text-sm text-[#4B5563] leading-[1.6]">محصولات واقعی در دست کاربران</p>
            </div>
          </div>
          <Badge variant="cyan" className="tabular-nums">
            {toPersianDigits(projects.length)} پروژه فعال
          </Badge>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#E7DDD2] p-8 text-center space-y-4">
            <p className="text-sm font-bold text-[#111827]">
              نمونه‌کارها در حال به‌روزرسانی هستند
            </p>
            <button
              type="button"
              onClick={() => openOrderModal({ stageId: "just-explore" })}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D13E24] hover:bg-[#B8321B] text-white font-bold text-xs px-5 py-2.5 min-h-[44px] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
            >
              <span>درخواست دمو</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => {
              const stack = parseTechStack(project.techStack).slice(0, 3);
              const fallbackImage =
                DEFAULT_STUDIO_IMAGES[idx % DEFAULT_STUDIO_IMAGES.length];
              const imageSrc = project.coverImage || fallbackImage;

              return (
                <article
                  key={project.id}
                  className="group flex flex-col rounded-3xl bg-white border border-[#E7DDD2] overflow-hidden hover:border-[#D13E24]/45 transition-colors duration-200"
                >
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden border-b border-[#E7DDD2] bg-[#F6EFE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D13E24]"
                  >
                    <img
                      src={imageSrc}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-base font-bold text-[#111827] mb-2 leading-[1.5] group-hover:text-[#D13E24] transition-colors duration-200 line-clamp-2 min-h-[48px]">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-[#4B5563] leading-[1.7] mb-4 line-clamp-2">
                      {project.summary}
                    </p>

                    <div className="mt-auto pt-3 border-t border-[#E7DDD2] mb-3 flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 text-emerald-700 shrink-0 mt-1" />
                      <p className="text-xs sm:text-[13px] font-semibold text-emerald-900 line-clamp-2 leading-[1.6] tabular-nums">
                        {project.result}
                      </p>
                    </div>

                    {stack.length > 0 && (
                      <div className="mb-4 text-xs text-[#4B5563] truncate" dir="ltr">
                        <bdi dir="ltr">{stack.join(" · ")}</bdi>
                      </div>
                    )}

                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#111827] hover:bg-[#D13E24] text-white py-2.5 px-4 min-h-[44px] text-sm font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
                    >
                      <span>مشاهده جزئیات پروژه</span>
                      <ArrowUpLeft className="h-4 w-4" />
                    </Link>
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
