import { prisma } from "@/lib/prisma";
import { Prisma, type SiteSettings } from "@prisma/client";
import type { z } from "zod";
import type { siteSettingsSchema } from "@/lib/validators";

export type StudioSiteSettings = SiteSettings & {
  brandSubtitle: string;
  heroBadge: string;
  heroPortraitPosition: string;
  heroPortraitScale: number;
};

interface ExtendedSettingsRow {
  brandSubtitle: string | null;
  heroBadge: string | null;
  heroPortraitPosition: string | null;
  heroPortraitScale: number | null;
}

export const DEFAULT_SITE_SETTINGS: StudioSiteSettings = {
  id: 1,
  brandName: "سعید دسترس",
  brandSubtitle: "توسعه‌دهنده ارشد موبایل و وب",
  heroBadge: "مهندسی و توسعه اختصاصی نرم‌افزار",
  heroImageUrl: "/images/hero-portrait.jpg",
  heroPortraitPosition: "center top",
  heroPortraitScale: 1.0,
  headline: "توسعه‌دهنده ارشد موبایل و وب",
  shortBio:
    "من سعید دسترس، مهندس نرم‌افزار با بیش از ۱۰ سال تجربه هستم.\nمحصولات موبایل و وب را با کیفیت استاندارد و پشتیبانی مستقیم می‌سازم.",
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

async function readExtendedColumns(): Promise<ExtendedSettingsRow | null> {
  try {
    const rows = await prisma.$queryRaw<ExtendedSettingsRow[]>`
      SELECT brandSubtitle, heroBadge, heroPortraitPosition, heroPortraitScale
      FROM SiteSettings
      WHERE id = 1
      LIMIT 1
    `;
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function getSiteSettings(): Promise<StudioSiteSettings> {
  try {
    let base = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    if (!base) {
      base = await prisma.siteSettings.create({
        data: {
          id: 1,
          brandName: DEFAULT_SITE_SETTINGS.brandName,
          heroImageUrl: DEFAULT_SITE_SETTINGS.heroImageUrl,
          headline: DEFAULT_SITE_SETTINGS.headline,
          shortBio: DEFAULT_SITE_SETTINGS.shortBio,
          longBio: DEFAULT_SITE_SETTINGS.longBio,
          leadMagnetTitle: DEFAULT_SITE_SETTINGS.leadMagnetTitle,
          leadMagnetUrl: DEFAULT_SITE_SETTINGS.leadMagnetUrl,
          telegramUrl: DEFAULT_SITE_SETTINGS.telegramUrl,
          whatsappUrl: DEFAULT_SITE_SETTINGS.whatsappUrl,
          phone: DEFAULT_SITE_SETTINGS.phone,
          githubUrl: DEFAULT_SITE_SETTINGS.githubUrl,
          linkedinUrl: DEFAULT_SITE_SETTINGS.linkedinUrl,
          estimatorConfig: Prisma.JsonNull,
        },
      });
    }

    const ext = await readExtendedColumns();
    return {
      ...base,
      brandSubtitle:
        ext?.brandSubtitle ??
        (base as Partial<StudioSiteSettings>).brandSubtitle ??
        DEFAULT_SITE_SETTINGS.brandSubtitle,
      heroBadge:
        ext?.heroBadge ??
        (base as Partial<StudioSiteSettings>).heroBadge ??
        DEFAULT_SITE_SETTINGS.heroBadge,
      heroPortraitPosition:
        ext?.heroPortraitPosition ??
        (base as Partial<StudioSiteSettings>).heroPortraitPosition ??
        DEFAULT_SITE_SETTINGS.heroPortraitPosition,
      heroPortraitScale:
        typeof ext?.heroPortraitScale === "number"
          ? ext.heroPortraitScale
          : typeof (base as Partial<StudioSiteSettings>).heroPortraitScale === "number"
          ? (base as StudioSiteSettings).heroPortraitScale
          : DEFAULT_SITE_SETTINGS.heroPortraitScale,
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function updateSiteSettings(
  data: z.infer<typeof siteSettingsSchema>
): Promise<StudioSiteSettings> {
  const corePayload = {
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

  const saved = await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: corePayload,
    create: { id: 1, ...corePayload },
  });

  const nextBrandSubtitle =
    data.brandSubtitle || DEFAULT_SITE_SETTINGS.brandSubtitle;
  const nextHeroBadge = data.heroBadge || DEFAULT_SITE_SETTINGS.heroBadge;
  const nextPosition =
    data.heroPortraitPosition || DEFAULT_SITE_SETTINGS.heroPortraitPosition;
  const nextScale =
    typeof data.heroPortraitScale === "number" &&
    Number.isFinite(data.heroPortraitScale)
      ? Math.min(2.0, Math.max(0.8, data.heroPortraitScale))
      : DEFAULT_SITE_SETTINGS.heroPortraitScale;

  await prisma.$executeRaw`
    UPDATE SiteSettings
    SET
      brandSubtitle = ${nextBrandSubtitle},
      heroBadge = ${nextHeroBadge},
      heroPortraitPosition = ${nextPosition},
      heroPortraitScale = ${nextScale}
    WHERE id = 1
  `;

  return {
    ...saved,
    brandSubtitle: nextBrandSubtitle,
    heroBadge: nextHeroBadge,
    heroPortraitPosition: nextPosition,
    heroPortraitScale: nextScale,
  };
}
