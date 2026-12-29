import { prisma } from "@/lib/prisma";
import type { Project, Prisma } from "@prisma/client";
import type { z } from "zod";
import type { projectSchema } from "@/lib/validators";

const FALLBACK_PROJECTS: Project[] = [
  {
    id: 1,
    title: "اپلیکیشن سازمانی پخش مویرگی و ثبت سفارش آفلاین (Enterprise SFA)",
    slug: "enterprise-offline-sfa-app",
    summary:
      "سامانه جامع ویزیتوری و فروش مویرگی با قابلیت کارکرد ۱۰۰٪ آفلاین، مدیریت مسیر مشتریان و همگام‌سازی خودکار با سرور ERP برای بیش از ۴۰۰ ویزیتور میدانی.",
    challenge:
      "ویزیتورهای میدانی در انبارها و مسیرهای بین‌شهری با قطعی مکرر اینترنت مواجه بودند که باعث از دست رفتن فاکتورها و تداخل موجودی می‌شد.",
    solution:
      "پیاده‌سازی معماری Offline-First مبتنی بر Clean Architecture با دیتابیس محلی رمزنگاری‌شده SQLite/Drift و صف همگام‌سازی پس‌زمینه هوشمند.",
    result:
      "ثبت ۱۰۰٪ سفارش‌ها بدون قطعی، کاهش ۶۵٪ زمان همگام‌سازی روزانه و پایداری ۹۹.۸۵٪ در استفاده بیش از ۴۰۰ ویزیتور.",
    techStack: "Flutter, Dart, SQLite, Drift, BLoC, Clean Architecture",
    coverImage: null,
    galleryImages: [],
    demoUrl: null,
    storeUrl: "https://github.com/saeeddastras",
    featured: true,
    published: true,
    sortOrder: 1,
    createdAt: new Date("2026-10-01T10:00:00Z"),
    updatedAt: new Date("2026-10-01T10:00:00Z"),
  },
  {
    id: 2,
    title: "اپلیکیشن چندمستاجره (Multi-Tenant SaaS) مدیریت خشکشویی و تحویل درب منزل",
    slug: "multi-tenant-saas-laundry-app",
    summary:
      "پلتفرم SaaS مبتنی بر Flutter برای مدیریت زنجیره خشکشویی‌ها شامل پنل مشتری، اپلیکیشن پیک، زمان‌بندی هوشمند تحویل و درگاه پرداخت اختصاصی هر شعبه.",
    challenge:
      "مجموعه‌های خشکشویی نیاز به اپلیکیشنی وایت‌لیبل داشتند که با یک کدبیس مشترک، برندینگ و تعرفه هر شعبه را به‌صورت مستقل پشتیبانی کند.",
    solution:
      "طراحی معماری ماژولار چندمستاجره با Dynamic Theme & Flavoring در Flutter، مدیریت وضعیت با Riverpod و ردیابی زنده پیک روی نقشه.",
    result:
      "راه‌اندازی سریع بیش از ۱۲ برند روی یک کدبیس، کاهش ۵۵٪ هزینه نگهداری و رشد ۳۸٪ تکرار سفارش مشتریان.",
    techStack: "Flutter, Dart, Riverpod, Firebase, Google Maps, Clean Architecture",
    coverImage: null,
    galleryImages: [],
    demoUrl: null,
    storeUrl: "https://cafebazaar.ir/",
    featured: true,
    published: true,
    sortOrder: 2,
    createdAt: new Date("2026-10-15T10:00:00Z"),
    updatedAt: new Date("2026-10-15T10:00:00Z"),
  },
  {
    id: 3,
    title: "اپلیکیشن حسابداری شخصی و مدیریت هوشمند دخل‌وخرج با Flutter",
    slug: "personal-accounting-flutter-app",
    summary:
      "اپلیکیشن سریع و سبک مدیریت مالی شخصی با تشخیص خودکار پیامک‌های بانکی، بودجه‌بندی ماهانه، نمودارهای تعاملی ۶۰ فریم و خروجی PDF/Excel.",
    challenge:
      "کاربران به دنبال اپلیکیشنی بدون نیاز به اینترنت دائم و با سرعت ثبت تراکنش زیر ۳ ثانیه و امنیت کامل داده‌های مالی بودند.",
    solution:
      "توسعه رابط کاربری روان در Flutter، پردازش محلی پیامک‌های بانکی از طریق Platform Channel نیتیو اندروید (Kotlin) و دیتابیس محلی SQLite.",
    result:
      "بیش از ۳۰ هزار نصب فعال با امتیاز ۴.۸ در مارکت‌ها و زمان اجرای اولیه (Cold Start) زیر ۰.۹ ثانیه.",
    techStack: "Flutter, Kotlin, Platform Channels, SQLite, Biometric Auth",
    coverImage: null,
    galleryImages: [],
    demoUrl: null,
    storeUrl: "https://myket.ir/",
    featured: true,
    published: true,
    sortOrder: 3,
    createdAt: new Date("2026-11-01T10:00:00Z"),
    updatedAt: new Date("2026-11-01T10:00:00Z"),
  },
];

export async function getPublishedProjects(onlyFeatured = false): Promise<Project[]> {
  try {
    return await prisma.project.findMany({
      where: {
        published: true,
        ...(onlyFeatured ? { featured: true } : {}),
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
  } catch {
    return onlyFeatured ? FALLBACK_PROJECTS.filter((p) => p.featured) : FALLBACK_PROJECTS;
  }
}

export async function getAllProjectsAdmin(): Promise<Project[]> {
  try {
    return await prisma.project.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
  } catch {
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    return await prisma.project.findFirst({
      where: { slug, published: true },
    });
  } catch {
    return FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;
  }
}

export async function getProjectById(id: number): Promise<Project | null> {
  return prisma.project.findUnique({ where: { id } });
}

export async function createProject(data: z.infer<typeof projectSchema>): Promise<Project> {
  return prisma.project.create({
    data: {
      title: data.title,
      slug: data.slug,
      summary: data.summary,
      challenge: data.challenge,
      solution: data.solution,
      result: data.result,
      techStack: data.techStack,
      coverImage: data.coverImage || null,
      galleryImages: (data.galleryImages ?? []) as Prisma.InputJsonValue,
      demoUrl: data.demoUrl || null,
      storeUrl: data.storeUrl || null,
      featured: data.featured ?? false,
      published: data.published ?? true,
      sortOrder: data.sortOrder ?? 0,
    },
  });
}

export async function updateProject(
  id: number,
  data: z.infer<typeof projectSchema>
): Promise<Project> {
  return prisma.project.update({
    where: { id },
    data: {
      title: data.title,
      slug: data.slug,
      summary: data.summary,
      challenge: data.challenge,
      solution: data.solution,
      result: data.result,
      techStack: data.techStack,
      coverImage: data.coverImage || null,
      galleryImages: (data.galleryImages ?? []) as Prisma.InputJsonValue,
      demoUrl: data.demoUrl || null,
      storeUrl: data.storeUrl || null,
      featured: data.featured ?? false,
      published: data.published ?? true,
      sortOrder: data.sortOrder ?? 0,
    },
  });
}

export async function deleteProject(id: number): Promise<void> {
  await prisma.project.delete({ where: { id } });
}

export async function countProjects(): Promise<number> {
  try {
    return await prisma.project.count();
  } catch {
    return 0;
  }
}
