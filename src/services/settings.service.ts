import { prisma } from "@/lib/prisma";
import { Prisma, type SiteSettings } from "@prisma/client";
import type { z } from "zod";
import type { siteSettingsSchema } from "@/lib/validators";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 1,
  brandName: "سعید دسترس",
  heroImageUrl: "/images/founder-brand.jpg",
  headline:
    "اپلیکیشن موبایل و وب‌سایت کسب‌وکارتان را بدون ریسک و با کیفیت مهندسی بسازید",
  shortBio:
    "من سعید دسترس هستم؛ طراح و سازنده وب‌سایت، اپلیکیشن موبایل و سیستم‌های اختصاصی با بیش از ۱۰ سال تجربه. مستقیماً با شما کار می‌کنم تا بدون پیچیدگی‌های شرکت‌های سنتی، محصولی سریع، پایدار و آماده رشد در بازار بسازیم.",
  longBio:
    "بیش از ۱۰ سال است که به‌صورت تخصصی وب‌سایت‌های اختصاصی، اپلیکیشن‌های موبایل و سیستم‌های نرم‌افزاری متناسب با نیاز کسب‌وکارها می‌سازم. در کار با من خبری از مدیر پروژه واسطه، جلسات فرسایشی و قالب‌های آماده نیست؛ خودم طراحی، ساخت و تحویل مرحله‌ای محصول شما را تا راه‌اندازی نهایی انجام می‌دهم.",
  leadMagnetTitle: "چک‌لیست رایگان ۷ نکته طلایی قبل از سفارش ساخت اپلیکیشن موبایل",
  leadMagnetUrl: "",
  telegramUrl: "https://t.me/saeeddastras",
  whatsappUrl: "",
  phone: "",
  githubUrl: "https://github.com/saeeddastras",
  linkedinUrl: "https://linkedin.com/in/saeeddastras",
  estimatorConfig: null,
};

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const existing = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    if (existing) {
      return existing;
    }
    return await prisma.siteSettings.create({
      data: {
        ...DEFAULT_SITE_SETTINGS,
        estimatorConfig: Prisma.JsonNull,
      },
    });
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function updateSiteSettings(
  data: z.infer<typeof siteSettingsSchema>
): Promise<SiteSettings> {
  const payload = {
    brandName: data.brandName,
    heroImageUrl: data.heroImageUrl || null,
    headline: data.headline,
    shortBio: data.shortBio,
    longBio: data.longBio,
    leadMagnetTitle: data.leadMagnetTitle,
    leadMagnetUrl: data.leadMagnetUrl || null,
    telegramUrl: data.telegramUrl || null,
    whatsappUrl: data.whatsappUrl || null,
    phone: data.phone || null,
    githubUrl: data.githubUrl || null,
    linkedinUrl: data.linkedinUrl || null,
  };

  return prisma.siteSettings.upsert({
    where: { id: 1 },
    update: payload,
    create: { id: 1, ...payload },
  });
}
