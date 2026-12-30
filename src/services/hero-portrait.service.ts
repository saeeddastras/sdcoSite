import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import {
  DEFAULT_SITE_SETTINGS,
  getSiteSettings,
} from "@/services/settings.service";

export interface HeroPortraitConfig {
  imageUrl: string;
  objectPosition: string;
  scale: number;
}

export async function getHeroPortraitConfig(): Promise<HeroPortraitConfig> {
  const settings = await getSiteSettings();
  return {
    imageUrl: settings.heroImageUrl || "/images/hero-portrait.jpg",
    objectPosition: settings.heroPortraitPosition || "center top",
    scale:
      typeof settings.heroPortraitScale === "number" &&
      Number.isFinite(settings.heroPortraitScale)
        ? settings.heroPortraitScale
        : 1.0,
  };
}

export async function updateHeroPortraitConfig(
  input: Partial<HeroPortraitConfig>
): Promise<HeroPortraitConfig> {
  const current = await getHeroPortraitConfig();
  const nextImageUrl =
    input.imageUrl !== undefined ? input.imageUrl : current.imageUrl;
  const nextPosition =
    input.objectPosition || current.objectPosition || "center top";
  const nextScale =
    typeof input.scale === "number" && Number.isFinite(input.scale)
      ? Math.min(2.0, Math.max(0.8, input.scale))
      : current.scale;

  const updated = await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {
      heroImageUrl: nextImageUrl || null,
    },
    create: {
      id: 1,
      brandName: DEFAULT_SITE_SETTINGS.brandName,
      heroImageUrl: nextImageUrl || null,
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

  await prisma.$executeRaw`
    UPDATE SiteSettings
    SET
      heroPortraitPosition = ${nextPosition},
      heroPortraitScale = ${nextScale}
    WHERE id = 1
  `;

  return {
    imageUrl: updated.heroImageUrl || "/images/hero-portrait.jpg",
    objectPosition: nextPosition,
    scale: nextScale,
  };
}
