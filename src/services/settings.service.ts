import { prisma } from "@/lib/prisma";
import { Prisma, type SiteSettings } from "@prisma/client";
import type { z } from "zod";
import type { siteSettingsSchema, quickStatusSchema } from "@/lib/validators";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 1,
  brandName: "سعید دسترس",
  heroImageUrl: "/images/founder-brand.jpg",
  headline:
    "طراحی و مهندسی اپلیکیشن‌های موبایل (Flutter و Android) با تمرکز بر سرعت، مقیاس‌پذیری و کارکرد آفلاین",
  shortBio:
    "برنامه‌نویس ارشد موبایل با بیش از ۶ سال تجربه تخصصی در ساخت اپلیکیشن‌های سازمانی و استارتاپی با Flutter، Dart و اندروید نیتیو (Kotlin / Java). تمرکز من بر معماری تمیز (Clean Architecture)، پایداری بالای ۹۹.۸٪ و تحویل مرحله‌ای بدون ریسک است.",
  longBio:
    "مسیر مهندسی من از توسعه نیتیو اندروید (Java و Kotlin) آغاز شد و در سال‌های اخیر با تمرکز عمیق بر اکوسیستم Flutter، طراحی سیستم‌های Offline-First و دیتابیس‌های محلی SQLite / Drift ادامه پیدا کرد. در طول این سال‌ها به شرکت‌های پخش سازمانی، استارتاپ‌های SaaS و تیم‌های محصول کمک کرده‌ام ایده‌های پیچیده خود را به اپلیکیشن‌هایی سریع، قابل نگهداری و آماده رشد تبدیل کنند.\n\nباور من این است که یک اپلیکیشن موفق فقط ظاهر زیبا نیست؛ بلکه باید در شرایط شبکه ضعیف بدون خطا کار کند، کدبیس آن توسط تیم داخلی کارفرما به‌سادگی توسعه یابد و خروجی آن به‌صورت شفاف و مرحله‌ای (Milestone-Based) در اختیار کسب‌وکار قرار گیرد.",
  availabilityStatus: true,
  availabilityText: "آماده پذیرش پروژه جدید • مشهد / ریموت",
  nowText:
    "در حال بهینه‌سازی موتور همگام‌سازی آفلاین (Offline Sync Engine) برای یک سامانه پخش سازمانی با Flutter و پذیرش ۱ پروژه جدید برای فصل پیشِ رو.",
  leadMagnetTitle: "چک‌لیست رایگان ۷ نکته طلایی قبل از سفارش ساخت اپلیکیشن موبایل",
  leadMagnetUrl: "#contact",
  telegramUrl: "https://t.me/saeeddastras",
  whatsappUrl: "https://wa.me/989150000000",
  phone: "09150000000",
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
    availabilityStatus: data.availabilityStatus,
    availabilityText: data.availabilityText,
    nowText: data.nowText,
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

export async function updateQuickStatus(
  data: z.infer<typeof quickStatusSchema>
): Promise<SiteSettings> {
  const current = await getSiteSettings();
  return prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {
      availabilityStatus: data.availabilityStatus,
      availabilityText: data.availabilityText ?? current.availabilityText,
      nowText: data.nowText,
    },
    create: {
      ...DEFAULT_SITE_SETTINGS,
      estimatorConfig: Prisma.JsonNull,
      availabilityStatus: data.availabilityStatus,
      availabilityText: data.availabilityText ?? DEFAULT_SITE_SETTINGS.availabilityText,
      nowText: data.nowText,
    },
  });
}
