import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, ArrowLeft } from "lucide-react";
import { getPostBySlug } from "@/services/post.service";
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
import { MarkdownRenderer } from "@/components/public/MarkdownRenderer";
import { Badge } from "@/components/ui/Badge";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "مقاله یافت نشد" };

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;

  return {
    title,
    description,
    alternates: { canonical: `${getSiteUrl()}/blog/${post.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      locale: "fa_IR",
      publishedTime: (post.publishedAt || post.createdAt).toISOString(),
      ...(post.coverImage ? { images: [post.coverImage] } : {}),
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, settings] = await Promise.all([
    getPostBySlug(slug),
    getSiteSettings(),
  ]);

  if (!post) {
    notFound();
  }

  const baseUrl = getSiteUrl();
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    datePublished: (post.publishedAt || post.createdAt).toISOString(),
    dateModified: post.updatedAt.toISOString(),
    inLanguage: "fa-IR",
    author: {
      "@type": "Person",
      name: settings.brandName,
      url: baseUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${post.slug}`,
    },
    ...(post.coverImage ? { image: `${baseUrl}${post.coverImage}` } : {}),
  };

  return (
    <QuickOrderProvider
      links={{
        telegramUrl: settings.telegramUrl,
        whatsappUrl: settings.whatsappUrl,
        phone: settings.phone,
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="studio-shell min-h-screen bg-[#FAF6F0] text-[#111827]">
        <Navbar brandName={settings.brandName} brandSubtitle={settings.brandSubtitle} />
        <main id="main-content" className="py-12 sm:py-20 bg-[#FAF6F0]">
          <article className="mx-auto max-w-3xl px-4 sm:px-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#4B5563] hover:text-[#111827] mb-8 transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
            >
              <ArrowRight className="h-4 w-4" />
              <span>بازگشت به لیست مقالات</span>
            </Link>

            <header className="mb-10 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#4B5563] tabular-nums">
                {post.isPopular && <Badge variant="amber">مقاله محبوب</Badge>}
                <time dateTime={(post.publishedAt || post.createdAt).toString()}>
                  {formatPersianDate(post.publishedAt || post.createdAt)}
                </time>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {toPersianDigits(estimateReadingTime(post.content))} دقیقه مطالعه
                </span>
              </div>

              <h1 className="text-[28px] sm:text-4xl font-extrabold text-[#111827] leading-[1.3] text-balance">
                {post.title}
              </h1>
              <p className="text-base sm:text-lg text-[#4B5563] leading-8 max-w-2xl">
                {post.excerpt}
              </p>
            </header>

            {post.coverImage && (
              <div className="rounded-3xl overflow-hidden border border-[#E7DDD2] bg-white p-2 mb-10">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-auto max-h-[460px] object-cover rounded-2xl"
                />
              </div>
            )}

            <div className="rounded-3xl bg-white border border-[#E7DDD2] p-6 sm:p-10 shadow-sm">
              <MarkdownRenderer content={post.content} />
            </div>

            <aside className="mt-12 rounded-3xl bg-[#111827] text-[#FAF6F0] p-6 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <span className="text-xs font-bold text-[#F59E0B]">
                  نیاز به اجرای پروژه مشابه دارید؟
                </span>
                <h2 className="text-xl font-extrabold text-white">
                  مشاوره کوتاه و رایگان برای انتخاب بهترین معماری
                </h2>
                <p className="text-base text-stone-300 leading-7">
                  اگر قصد ساخت اپلیکیشن موبایل یا وب‌سایت اختصاصی دارید، مشخصات پروژه را ثبت کنید تا مستقیم با هم بررسی کنیم.
                </p>
              </div>
              <Link
                href="/#contact"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#D13E24] hover:bg-[#D13E24] text-white font-bold text-sm px-6 py-3 min-h-[48px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <span>ثبت سفارش پروژه</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </aside>
          </article>
        </main>
        <Footer settings={settings} />
      </div>
    </QuickOrderProvider>
  );
}
