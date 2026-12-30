import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ExternalLink,
  Store,
  TrendingUp,
  Wrench,
  AlertTriangle,
  ArrowLeft,
} from "lucide-react";
import { getProjectBySlug } from "@/services/project.service";
import { getSiteSettings } from "@/services/settings.service";
import { parseTechStack, parseGalleryImages, getSiteUrl } from "@/lib/format";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { QuickOrderProvider } from "@/components/public/QuickOrderModal";
import { ScreenshotGallery } from "@/components/public/ScreenshotGallery";
import { Badge } from "@/components/ui/Badge";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "پروژه یافت نشد" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `${getSiteUrl()}/portfolio/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      locale: "fa_IR",
      ...(project.coverImage ? { images: [project.coverImage] } : {}),
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, settings] = await Promise.all([
    getProjectBySlug(slug),
    getSiteSettings(),
  ]);

  if (!project) {
    notFound();
  }

  const stack = parseTechStack(project.techStack);
  const gallery = parseGalleryImages(project.galleryImages);
  const fallbackCover =
    project.slug === "multi-tenant-saas-laundry-app"
      ? "/images/project-saas.jpg"
      : project.slug === "personal-accounting-flutter-app"
      ? "/images/project-finance.jpg"
      : "/images/project-sfa.jpg";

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
        <main id="main-content" className="py-12 sm:py-20 bg-[#FAF6F0]">
          <article className="mx-auto max-w-4xl px-4 sm:px-6">
            <Link
              href="/#portfolio"
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#4B5563] hover:text-[#111827] mb-8 transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
            >
              <ArrowRight className="h-4 w-4" />
              <span>بازگشت به نمونه‌کارها</span>
            </Link>

            <header className="mb-10 space-y-6">
              <Badge variant="indigo">مطالعه موردی پروژه</Badge>
              <h1 className="text-[28px] sm:text-4xl font-extrabold text-[#111827] leading-[1.3] text-balance">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg text-[#4B5563] leading-8 max-w-2xl">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-2" dir="ltr">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-[#E7DDD2] text-[#111827]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(project.demoUrl || project.storeUrl) && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.storeUrl && (
                    <a
                      href={project.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D13E24] hover:bg-[#D13E24] text-white text-sm font-bold px-5 py-3 min-h-[44px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
                    >
                      <Store className="h-4 w-4" />
                      <span>مشاهده در مارکت / گیت‌هاب</span>
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-[#F3EFE8] border border-[#E7DDD2] text-[#111827] text-sm font-bold px-5 py-3 min-h-[44px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>مشاهده دمو</span>
                    </a>
                  )}
                </div>
              )}
            </header>

            <div className="rounded-3xl overflow-hidden border border-[#E7DDD2] bg-white p-2 mb-10 warm-shadow">
              <img
                src={project.coverImage || fallbackCover}
                alt={project.title}
                className="w-full h-auto max-h-[520px] object-cover rounded-2xl"
              />
            </div>

            <div className="grid grid-cols-1 gap-6">
              <section className="rounded-3xl bg-white border border-[#E7DDD2] p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2.5 text-[#D13E24] font-extrabold text-lg">
                  <AlertTriangle className="h-5 w-5 shrink-0" />
                  <h2>نیاز و چالش پروژه</h2>
                </div>
                <p className="text-base text-[#44403C] leading-7 whitespace-pre-line max-w-2xl">
                  {project.challenge}
                </p>
              </section>

              <section className="rounded-3xl bg-white border border-[#E7DDD2] p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2.5 text-[#0F766E] font-extrabold text-lg">
                  <Wrench className="h-5 w-5 shrink-0" />
                  <h2>راه‌حل و نحوه پیاده‌سازی</h2>
                </div>
                <p className="text-base text-[#44403C] leading-7 whitespace-pre-line max-w-2xl">
                  {project.solution}
                </p>
              </section>

              <section className="rounded-3xl bg-emerald-50 border border-emerald-200 p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2.5 text-emerald-800 font-extrabold text-lg">
                  <TrendingUp className="h-5 w-5 shrink-0" />
                  <h2>نتیجه و دستاورد واقعی</h2>
                </div>
                <p className="text-base text-emerald-950 leading-7 whitespace-pre-line max-w-2xl tabular-nums">
                  {project.result}
                </p>
              </section>
            </div>

            <ScreenshotGallery images={gallery} projectTitle={project.title} />

            <aside className="mt-16 rounded-3xl bg-[#111827] text-[#FAF6F0] p-6 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h2 className="text-xl font-extrabold text-white">
                  پروژه مشابهی برای کسب‌وکارتان می‌خواهید؟
                </h2>
                <p className="text-base text-stone-300 leading-7">
                  جزئیات ایده خود را بفرستید تا در یک گفتگوی کوتاه و رایگان مسیر اجرا و برآورد زمان را مشخص کنیم.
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
