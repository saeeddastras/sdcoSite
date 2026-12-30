import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowLeft, Flame } from "lucide-react";
import { getPublishedPosts } from "@/services/post.service";
import { getSiteSettings } from "@/services/settings.service";
import {
  formatPersianDate,
  estimateReadingTime,
  getSiteUrl,
  toPersianDigits,
} from "@/lib/format";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { QuickOrderProvider } from "@/components/public/QuickOrderModal";
import { Badge } from "@/components/ui/Badge";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: "مقالات تخصصی ساخت اپلیکیشن موبایل و وب‌سایت",
    description: `یادداشت‌ها و تجربیات ${settings.brandName} درباره Flutter، Android، Next.js و راه‌اندازی موفق محصولات دیجیتال.`,
    alternates: { canonical: `${getSiteUrl()}/blog` },
  };
}

export default async function BlogIndexPage() {
  const [posts, settings] = await Promise.all([
    getPublishedPosts(),
    getSiteSettings(),
  ]);

  return (
    <QuickOrderProvider
      links={{
        telegramUrl: settings.telegramUrl,
        whatsappUrl: settings.whatsappUrl,
        phone: settings.phone,
      }}
    >
      <div className="studio-shell min-h-screen bg-[#FAF6F0] text-[#111827]">
        <Navbar brandName={settings.brandName} brandSubtitle={settings.brandSubtitle} />
        <main id="main-content" className="py-16 sm:py-24 bg-[#FAF6F0]">
          <div className="mx-auto max-w-[1380px] px-3 sm:px-5">
            <header className="max-w-2xl mb-12 space-y-4">
              <Badge variant="indigo">وبلاگ و یادداشت‌ها</Badge>
              <h1 className="text-[28px] sm:text-4xl font-extrabold text-[#111827] leading-[1.3] text-balance">
                مقالات کاربردی توسعه موبایل و وب
              </h1>
              <p className="text-base text-[#4B5563] leading-7">
                آموزش‌های عملی، الگوهای معماری تمیز و راهنماهای تصمیم‌گیری برای صاحبان کسب‌وکار و توسعه‌دهندگان.
              </p>
            </header>

            {posts.length === 0 ? (
              <div className="rounded-3xl bg-white border border-[#E7DDD2] p-12 text-center text-[#4B5563] text-base">
                هنوز مقاله‌ای منتشر نشده است.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <article
                    key={post.id}
                    className="group flex flex-col rounded-3xl bg-white border border-[#E7DDD2] overflow-hidden hover:border-[#D13E24]/40 transition-colors duration-200"
                  >
                    {post.coverImage && (
                      <Link
                        href={`/blog/${post.slug}`}
                        className="block aspect-[16/9] overflow-hidden border-b border-[#E7DDD2] bg-[#F3EFE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D13E24]"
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
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#4B5563] mb-4 tabular-nums">
                        {post.isPopular && (
                          <Badge variant="amber">
                            <Flame className="h-3 w-3" />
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

                      <h2 className="text-lg font-extrabold text-[#111827] mb-3 leading-[1.4] group-hover:text-[#D13E24] transition-colors duration-200 text-balance">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
                        >
                          {post.title}
                        </Link>
                      </h2>

                      <p className="text-base text-[#4B5563] leading-7 mb-6 line-clamp-3">
                        {post.excerpt}
                      </p>

                      <Link
                        href={`/blog/${post.slug}`}
                        className="mt-auto pt-4 border-t border-[#E7DDD2] inline-flex items-center gap-2 text-sm font-bold text-[#D13E24] group-hover:text-[#111827] transition-colors duration-200 min-h-[44px] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
                      >
                        <span>مطالعه مقاله</span>
                        <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </main>
        <Footer settings={settings} />
      </div>
    </QuickOrderProvider>
  );
}
