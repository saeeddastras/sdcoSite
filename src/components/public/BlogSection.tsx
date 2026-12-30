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
  const hasPopular = popularPosts.length > 0;
  const [tab, setTab] = React.useState<"popular" | "latest">(
    hasPopular ? "popular" : "latest"
  );
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const tabs: Array<{ key: "popular" | "latest"; label: string; icon?: boolean }> =
    hasPopular
      ? [
          { key: "popular", label: "محبوب", icon: true },
          { key: "latest", label: "جدید" },
        ]
      : [{ key: "latest", label: "جدید" }];

  const activePosts = tab === "popular" && hasPopular ? popularPosts : latestPosts;

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (tabs.length <= 1) return;
    let nextIdx: number | null = null;
    if (e.key === "ArrowLeft") {
      // In RTL, ArrowLeft advances to the next tab visually
      nextIdx = (idx + 1) % tabs.length;
    } else if (e.key === "ArrowRight") {
      nextIdx = (idx - 1 + tabs.length) % tabs.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = tabs.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setTab(tabs[nextIdx].key);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const gridClass =
    activePosts.length === 1
      ? "grid grid-cols-1 max-w-md gap-6"
      : activePosts.length === 2
      ? "grid grid-cols-1 md:grid-cols-2 gap-6"
      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";

  return (
    <section
      id="blog"
      className="scroll-mt-24 py-16 sm:py-20 border-b border-[#E7DDD2] studio-bg-clean"
    >
      <div className="mx-auto max-w-[1380px] px-3 sm:px-5 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-11 w-11 rounded-2xl bg-[#E54D32]/10 border border-[#E54D32]/20 text-[#E54D32] flex items-center justify-center shrink-0">
              <BookOpen className="h-5 w-5" />
            </span>
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#111827] leading-[1.35]">
                وبلاگ
              </h2>
              <p className="text-sm text-[#4B5563] leading-[1.6]">یادداشت‌های فنی و محصول</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {tabs.length > 1 && (
              <div
                role="tablist"
                aria-label="فیلتر مقالات"
                className="inline-flex items-center rounded-full bg-white border border-[#E7DDD2] p-1"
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
                      className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] text-xs font-bold rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24] ${
                        selected
                          ? "bg-[#111827] text-white"
                          : "text-[#4B5563] hover:text-[#111827]"
                      }`}
                    >
                      {item.icon && <Flame className="h-3.5 w-3.5" />}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D13E24] hover:text-[#111827] transition-colors duration-200 min-h-[44px] rounded-lg px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
            >
              <span>همه مقالات</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div
          id="blog-tabpanel"
          role="tabpanel"
          aria-labelledby={tabs.length > 1 ? `blog-tab-${tab}` : undefined}
        >
          {activePosts.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#E7DDD2] p-8 text-center space-y-4">
              <p className="text-sm font-semibold text-[#4B5563]">
                هنوز مقاله‌ای منتشر نشده است.
              </p>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF6F0] border border-[#E7DDD2] hover:border-[#D13E24]/50 px-5 py-2.5 min-h-[44px] text-xs font-bold text-[#111827] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
              >
                <span>مشاهده آرشیو وبلاگ</span>
                <ArrowLeft className="h-3.5 w-3.5 text-[#E54D32]" />
              </Link>
            </div>
          ) : (
            <div className={gridClass}>
              {activePosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col rounded-3xl bg-white border border-[#E7DDD2] overflow-hidden hover:border-[#D13E24]/45 transition-colors duration-200"
                >
                  {post.coverImage && (
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block aspect-[16/9] overflow-hidden border-b border-[#E7DDD2] bg-[#F6EFE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D13E24]"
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

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#4B5563] mb-3 tabular-nums">
                      {post.isPopular && (
                        <Badge variant="amber" className="py-0.5 px-2 text-xs">
                          محبوب
                        </Badge>
                      )}
                      <time dateTime={(post.publishedAt || post.createdAt).toString()}>
                        {formatPersianDate(post.publishedAt || post.createdAt)}
                      </time>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {toPersianDigits(estimateReadingTime(post.content))} دقیقه
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#111827] mb-2 leading-[1.5] group-hover:text-[#D13E24] transition-colors duration-200 line-clamp-2 min-h-[48px] text-balance">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
                      >
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-[#4B5563] leading-[1.7] mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-auto pt-3 border-t border-[#E7DDD2] inline-flex items-center gap-1.5 text-sm font-bold text-[#D13E24] group-hover:text-[#111827] transition-colors duration-200 min-h-[44px] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
                    >
                      <span>مطالعه مقاله</span>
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
