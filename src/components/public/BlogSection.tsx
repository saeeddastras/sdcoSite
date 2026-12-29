"use client";

import * as React from "react";
import Link from "next/link";
import { Flame, Clock, ArrowLeft, BookOpen } from "lucide-react";
import type { Post } from "@prisma/client";
import { formatPersianDate, estimateReadingTime, toPersianDigits } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";

interface BlogSectionProps {
  popularPosts: Post[];
  latestPosts: Post[];
}

export function BlogSection({ popularPosts, latestPosts }: BlogSectionProps) {
  const [tab, setTab] = React.useState<"popular" | "latest">(
    popularPosts.length > 0 ? "popular" : "latest"
  );
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const activePosts = tab === "popular" ? popularPosts : latestPosts;

  const tabs: Array<{ key: "popular" | "latest"; label: string; icon?: boolean }> = [
    { key: "popular", label: "محبوب", icon: true },
    { key: "latest", label: "جدید" },
  ];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      const nextIdx = (idx + 1) % tabs.length;
      setTab(tabs[nextIdx].key);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const gridClass =
    activePosts.length === 1
      ? "grid grid-cols-1 max-w-md gap-5"
      : activePosts.length === 2
      ? "grid grid-cols-1 md:grid-cols-2 gap-5"
      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5";

  return (
    <section
      id="blog"
      className="py-14 sm:py-16 border-b border-[#E7DDD2] studio-bg-mesh"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-2xl bg-[#C24927]/10 border border-[#C24927]/20 text-[#C24927] flex items-center justify-center shrink-0">
              <BookOpen className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl lg:text-[22px] font-bold text-[#1C1917] leading-[1.3]">
                وبلاگ
              </h2>
              <p className="text-xs text-[#57534E]">یادداشت‌های فنی و محصول</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              role="tablist"
              aria-label="فیلتر مقالات"
              className="inline-flex items-center rounded-full bg-white/90 border border-[#E7DDD2] p-1"
            >
              {tabs.map((item, idx) => {
                const selected = tab === item.key;
                return (
                  <button
                    key={item.key}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`blog-tab-${item.key}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="blog-tabpanel"
                    tabIndex={selected ? 0 : -1}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    onClick={() => setTab(item.key)}
                    className={`inline-flex items-center gap-1 px-3.5 py-1.5 min-h-[38px] text-xs font-bold rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] ${
                      selected
                        ? "bg-[#1C1917] text-white"
                        : "text-[#57534E] hover:text-[#1C1917]"
                    }`}
                  >
                    {item.icon && <Flame className="h-3.5 w-3.5" />}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#B84321] hover:text-[#1C1917] transition-colors duration-200 min-h-[44px] rounded-lg px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
            >
              <span>همه</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div
          id="blog-tabpanel"
          role="tabpanel"
          aria-labelledby={`blog-tab-${tab}`}
        >
          {activePosts.length === 0 ? (
            <div className="rounded-3xl bg-white/90 border border-[#E7DDD2] p-8 text-center text-[#57534E] text-xs sm:text-sm">
              هنوز مقاله‌ای منتشر نشده است.
            </div>
          ) : (
            <div className={gridClass}>
              {activePosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col rounded-3xl bg-white/90 backdrop-blur-md border border-[#E7DDD2] overflow-hidden hover:border-[#B84321]/45 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(28,25,23,0.12)] transition-all duration-200"
                >
                  {post.coverImage && (
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block aspect-[16/9] overflow-hidden border-b border-[#E7DDD2] bg-[#F3ECE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B84321]"
                    >
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </Link>
                  )}

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-[#57534E] mb-2.5 tabular-nums">
                      {post.isPopular && (
                        <Badge variant="amber" className="py-0.5 px-2 text-[10px]">
                          محبوب
                        </Badge>
                      )}
                      <time dateTime={(post.publishedAt || post.createdAt).toString()}>
                        {formatPersianDate(post.publishedAt || post.createdAt)}
                      </time>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {toPersianDigits(estimateReadingTime(post.content))} دقیقه
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-[15px] font-bold text-[#1C1917] mb-1.5 leading-snug group-hover:text-[#B84321] transition-colors duration-200 line-clamp-1">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                      >
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-xs text-[#57534E] leading-6 mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-auto pt-3 border-t border-[#E7DDD2] inline-flex items-center gap-1 text-xs font-bold text-[#B84321] group-hover:text-[#1C1917] transition-colors duration-200 min-h-[40px] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                    >
                      <span>مطالعه</span>
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
