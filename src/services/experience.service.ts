import { prisma } from "@/lib/prisma";
import type { Experience, Testimonial } from "@prisma/client";
import type { z } from "zod";
import type { experienceSchema, testimonialSchema } from "@/lib/validators";

const FALLBACK_EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "مشاور معماری و توسعه‌دهنده ارشد موبایل (فریلنسر و سازمانی)",
    company: "همکاری مستقل با استارتاپ‌ها و شرکت‌های سازمانی",
    period: "۱۴۰۲ تا اکنون",
    description:
      "طراحی و تحویل بیش از ۱۰ اپلیکیشن کراس‌پلتفرم Flutter و سیستم‌های Offline-First سازمانی با تمرکز بر معماری تمیز، بهینه‌سازی عملکرد و انتشار موفق در مارکت‌ها.",
    techStack: "Flutter, Dart, Clean Architecture, Drift SQLite, Kotlin",
    sortOrder: 1,
    createdAt: new Date("2026-01-01T00:00:00Z"),
  },
  {
    id: 2,
    role: "توسعه‌دهنده ارشد Flutter و Android",
    company: "تیم مهندسی نرم‌افزار پخش و لجستیک سازمانی",
    period: "۱۴۰۰ تا ۱۴۰۲",
    description:
      "رهبری فنی بازنویسی اپلیکیشن ویزیتوری از کدبیس قدیمی به معماری مدرن آفلاین‌محور؛ کاهش ۶۵٪ خطاهای همگام‌سازی و افزایش پایداری در بیش از ۴۰۰ دستگاه.",
    techStack: "Flutter, BLoC, SQLite, Kotlin, REST API",
    sortOrder: 2,
    createdAt: new Date("2024-01-01T00:00:00Z"),
  },
  {
    id: 3,
    role: "برنامه‌نویس نیتیو اندروید (Kotlin / Java)",
    company: "استودیو تولید محصول و اپلیکیشن‌های موبایل",
    period: "۱۳۹۸ تا ۱۴۰۰",
    description:
      "توسعه و نگهداری اپلیکیشن‌های بومی اندروید، پیاده‌سازی سرویس‌های پس‌زمینه، ارتباط با دستگاه‌های بلوتوثی و مهاجرت تدریجی پروژه‌های Java به Kotlin.",
    techStack: "Kotlin, Java, Room DB, Coroutines, MVVM",
    sortOrder: 3,
    createdAt: new Date("2022-01-01T00:00:00Z"),
  },
];

const FALLBACK_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    authorName: "مهندس رضا کریمی",
    authorRole: "مدیر فناوری اطلاعات (CTO) در هلدینگ پخش سازمانی",
    quote:
      "تسلط عمیق سعید بر معماری آفلاین و تعهد دقیق به تحویل مرحله‌ای باعث شد نسخه جدید اپلیکیشن ویزیتوری ما بدون قطعی در کل ناوگان عملیاتی شود و تیم داخلی ما به‌راحتی توسعه آن را ادامه دهد.",
    avatarUrl: null,
    published: true,
    createdAt: new Date("2026-06-01T00:00:00Z"),
  },
  {
    id: 2,
    authorName: "سارا محمدی",
    authorRole: "مدیر محصول در استارتاپ خدمات SaaS",
    quote:
      "به‌جای صرفاً پیاده‌سازی تسک‌ها، ریسک‌های معماری و تجربه کاربری را پیش از کدنویسی شفاف می‌کردند. کیفیت کد Flutter و تحویل منظم دموها سرعت ورود ما به بازار را دو برابر کرد.",
    avatarUrl: null,
    published: true,
    createdAt: new Date("2026-08-01T00:00:00Z"),
  },
];

export async function getExperiences(): Promise<Experience[]> {
  try {
    return await prisma.experience.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    });
  } catch {
    return FALLBACK_EXPERIENCES;
  }
}

export async function createExperience(
  data: z.infer<typeof experienceSchema>
): Promise<Experience> {
  return prisma.experience.create({
    data: {
      role: data.role,
      company: data.company,
      period: data.period,
      description: data.description,
      techStack: data.techStack || null,
      sortOrder: data.sortOrder ?? 0,
    },
  });
}

export async function updateExperience(
  id: number,
  data: z.infer<typeof experienceSchema>
): Promise<Experience> {
  return prisma.experience.update({
    where: { id },
    data: {
      role: data.role,
      company: data.company,
      period: data.period,
      description: data.description,
      techStack: data.techStack || null,
      sortOrder: data.sortOrder ?? 0,
    },
  });
}

export async function deleteExperience(id: number): Promise<void> {
  await prisma.experience.delete({ where: { id } });
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  try {
    return await prisma.testimonial.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    return FALLBACK_TESTIMONIALS;
  }
}

export async function getAllTestimonialsAdmin(): Promise<Testimonial[]> {
  try {
    return await prisma.testimonial.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch {
    return [];
  }
}

export async function createTestimonial(
  data: z.infer<typeof testimonialSchema>
): Promise<Testimonial> {
  return prisma.testimonial.create({
    data: {
      authorName: data.authorName,
      authorRole: data.authorRole,
      quote: data.quote,
      avatarUrl: data.avatarUrl || null,
      published: data.published ?? true,
    },
  });
}

export async function updateTestimonial(
  id: number,
  data: z.infer<typeof testimonialSchema>
): Promise<Testimonial> {
  return prisma.testimonial.update({
    where: { id },
    data: {
      authorName: data.authorName,
      authorRole: data.authorRole,
      quote: data.quote,
      avatarUrl: data.avatarUrl || null,
      published: data.published ?? true,
    },
  });
}

export async function deleteTestimonial(id: number): Promise<void> {
  await prisma.testimonial.delete({ where: { id } });
}
