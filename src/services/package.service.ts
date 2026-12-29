import { prisma } from "@/lib/prisma";
import type { Package, Prisma } from "@prisma/client";
import type { z } from "zod";
import type { packageSchema } from "@/lib/validators";

const FALLBACK_PACKAGES: Package[] = [
  {
    id: 1,
    title: "وب‌سایت و پنل مدیریت اختصاصی",
    subtitle: "مناسب شرکت‌ها، فروشگاه‌ها و استارتاپ‌های وب بدون وابستگی به قالب‌های کند",
    priceText: "شروع از ۸۰ میلیون تومان",
    deliveryTime: "۲ تا ۴ هفته",
    features: [
      "طراحی مدرن و کاملاً ریسپانسیو (Next.js)",
      "سئو فنی و سرعت بارگذاری نزدیک به ۱۰۰ گوگل",
      "پنل مدیریت اختصاصی محتوا، کاربران یا سفارش‌ها",
      "اتصال به درگاه پرداخت و پیامک احراز هویت",
      "تحویل کامل سورس‌کد و آموزش پنل",
    ],
    ctaText: "برآورد دقیق وب‌سایت",
    isPopular: false,
    published: true,
    sortOrder: 1,
    createdAt: new Date("2026-12-01T00:00:00Z"),
    updatedAt: new Date("2026-12-01T00:00:00Z"),
  },
  {
    id: 2,
    title: "اپلیکیشن موبایل (Android و iOS)",
    subtitle: "ساخت هم‌زمان دو نسخه اندروید و آیفون با Flutter و کیفیت نیتیو",
    priceText: "شروع از ۹۵ میلیون تومان",
    deliveryTime: "۴ تا ۶ هفته",
    features: [
      "خروجی هم‌زمان Android و iOS با یک کدبیس تمیز",
      "طراحی UI/UX استاندارد و کاملاً راست‌چین فارسی",
      "ورود پیامکی، درگاه پرداخت و پوش‌نوتیفیکیشن",
      "معماری Clean Architecture آماده توسعه آینده",
      "انتشار در کافه‌بازار، مایکت و گوگل‌پلی + ۱ ماه پشتیبانی",
    ],
    ctaText: "برآورد دقیق اپلیکیشن",
    isPopular: true,
    published: true,
    sortOrder: 2,
    createdAt: new Date("2026-12-01T00:00:00Z"),
    updatedAt: new Date("2026-12-01T00:00:00Z"),
  },
  {
    id: 3,
    title: "پکیج کامل: اپلیکیشن + وب‌سایت + پنل یکپارچه",
    subtitle: "راه‌حل جامع برای کسب‌وکارهایی که اکوسیستم کامل و آماده رشد می‌خواهند",
    priceText: "شروع از ۱۶۰ میلیون تومان",
    deliveryTime: "۶ تا ۱۰ هفته",
    features: [
      "اپلیکیشن Android و iOS + وب‌سایت سئومحور",
      "پنل مدیریت مرکزی و API اختصاصی پرسرعت",
      "امکان کارکرد آفلاین (Offline-First) و همگام‌سازی خودکار",
      "تحویل و تسویه مرحله‌ای با دموی هفتگی",
      "مالکیت ۱۰۰٪ سورس‌کد + ۳ ماه پشتیبانی فنی",
    ],
    ctaText: "مشاوره پکیج کامل",
    isPopular: false,
    published: true,
    sortOrder: 3,
    createdAt: new Date("2026-12-01T00:00:00Z"),
    updatedAt: new Date("2026-12-01T00:00:00Z"),
  },
];

export async function getPublishedPackages(): Promise<Package[]> {
  try {
    const items = await prisma.package.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    });
    return items.length > 0 ? items : FALLBACK_PACKAGES;
  } catch {
    return FALLBACK_PACKAGES;
  }
}

export async function getAllPackagesAdmin(): Promise<Package[]> {
  try {
    return await prisma.package.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    });
  } catch {
    return [];
  }
}

export async function createPackage(data: z.infer<typeof packageSchema>): Promise<Package> {
  return prisma.package.create({
    data: {
      title: data.title,
      subtitle: data.subtitle,
      priceText: data.priceText,
      deliveryTime: data.deliveryTime,
      features: data.features as Prisma.InputJsonValue,
      ctaText: data.ctaText,
      isPopular: data.isPopular ?? false,
      published: data.published ?? true,
      sortOrder: data.sortOrder ?? 0,
    },
  });
}

export async function updatePackage(
  id: number,
  data: z.infer<typeof packageSchema>
): Promise<Package> {
  return prisma.package.update({
    where: { id },
    data: {
      title: data.title,
      subtitle: data.subtitle,
      priceText: data.priceText,
      deliveryTime: data.deliveryTime,
      features: data.features as Prisma.InputJsonValue,
      ctaText: data.ctaText,
      isPopular: data.isPopular ?? false,
      published: data.published ?? true,
      sortOrder: data.sortOrder ?? 0,
    },
  });
}

export async function deletePackage(id: number): Promise<void> {
  await prisma.package.delete({ where: { id } });
}
