import { prisma } from "@/lib/prisma";
import type { Post } from "@prisma/client";
import type { z } from "zod";
import type { postSchema } from "@/lib/validators";

const FALLBACK_POSTS: Post[] = [
  {
    id: 1,
    title: "معماری Offline-First در Flutter: راهنمای عملی طراحی دیتابیس محلی و Sync Engine",
    slug: "offline-first-architecture-flutter-sync-engine",
    excerpt:
      "چگونه اپلیکیشن‌های فلاتر را طوری طراحی کنیم که در نبود اینترنت بدون خطا کار کنند و پس از اتصال، داده‌ها را بدون تداخل همگام‌سازی نمایند؟",
    content: `## چرا معماری Offline-First حیاتی است؟

در اپلیکیشن‌های سازمانی و میدانی، دیتابیس محلی (\`SQLite / Drift\`) به‌عنوان **Single Source of Truth** عمل می‌کند و رابط کاربری همیشه از حافظه محلی تغذیه می‌شود.

\`\`\`dart
class SyncOperation {
  final String id;
  final String entityType;
  final String payloadJson;
  const SyncOperation({required this.id, required this.entityType, required this.payloadJson});
}
\`\`\``,
    coverImage: null,
    seoTitle: "آموزش معماری Offline-First و Sync Engine در Flutter | سعید دسترس",
    seoDescription:
      "راهنمای مهندسی پیاده‌سازی معماری Offline-First در فلاتر با Drift و SQLite و مدیریت تداخل داده‌ها.",
    isPopular: true,
    published: true,
    publishedAt: new Date("2026-11-15T10:00:00Z"),
    createdAt: new Date("2026-11-15T10:00:00Z"),
    updatedAt: new Date("2026-11-15T10:00:00Z"),
  },
  {
    id: 2,
    title: "مقایسه واقعی Flutter و Kotlin نیتیو در سال ۱۴۰۵: کدام‌یک برای کسب‌وکار شما مناسب‌تر است؟",
    slug: "flutter-vs-native-kotlin-business-guide",
    excerpt:
      "بررسی فنی و اقتصادی انتخاب بین Flutter و توسعه نیتیو اندروید با Kotlin؛ چه زمانی کراس‌پلتفرم برنده است و چه زمانی نیتیو ضروری است؟",
    content: `## انتخاب هوشمندانه تکنولوژی موبایل

پاسخ حرفه‌ای به بودجه، زمان ورود به بازار و نیازهای سخت‌افزاری محصول شما وابسته است.`,
    coverImage: null,
    seoTitle: "مقایسه Flutter و Kotlin نیتیو برای ساخت اپلیکیشن",
    seoDescription: "بررسی تخصصی مزایا و هزینه‌های Flutter در برابر Android نیتیو (Kotlin).",
    isPopular: true,
    published: true,
    publishedAt: new Date("2026-12-01T10:00:00Z"),
    createdAt: new Date("2026-12-01T10:00:00Z"),
    updatedAt: new Date("2026-12-01T10:00:00Z"),
  },
  {
    id: 3,
    title: "چطور با Clean Architecture در Flutter هزینه نگهداری پروژه را نصف کنیم؟",
    slug: "clean-architecture-flutter-maintainability",
    excerpt:
      "تفکیک لایه‌های Presentation، Domain و Data برای ساخت اپلیکیشن‌های قابل نگهداری و تست‌پذیر.",
    content: `## لایه‌بندی استاندارد در پروژه‌های مقیاس‌پذیر

با جداسازی کامل منطق کسب‌وکار از دیتابیس و UI، توسعه فیچرهای جدید سریع و کم‌هزینه می‌ماند.`,
    coverImage: null,
    seoTitle: "پیاده‌سازی Clean Architecture در Flutter",
    seoDescription: "آشنایی با لایه‌بندی Clean Architecture در فلاتر برای کاهش هزینه نگهداری.",
    isPopular: false,
    published: true,
    publishedAt: new Date("2026-12-18T10:00:00Z"),
    createdAt: new Date("2026-12-18T10:00:00Z"),
    updatedAt: new Date("2026-12-18T10:00:00Z"),
  },
];

export async function getPublishedPosts(limit?: number): Promise<Post[]> {
  try {
    return await prisma.post.findMany({
      where: { published: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      ...(limit ? { take: limit } : {}),
    });
  } catch {
    return limit ? FALLBACK_POSTS.slice(0, limit) : FALLBACK_POSTS;
  }
}

export async function getPopularPosts(limit = 4): Promise<Post[]> {
  try {
    return await prisma.post.findMany({
      where: { published: true, isPopular: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: limit,
    });
  } catch {
    return FALLBACK_POSTS.filter((p) => p.isPopular).slice(0, limit);
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    return await prisma.post.findFirst({
      where: { slug, published: true },
    });
  } catch {
    return FALLBACK_POSTS.find((p) => p.slug === slug) ?? null;
  }
}

export async function getAllPostsAdmin(): Promise<Post[]> {
  try {
    return await prisma.post.findMany({
      orderBy: [{ updatedAt: "desc" }],
    });
  } catch {
    return [];
  }
}

export async function createPost(data: z.infer<typeof postSchema>): Promise<Post> {
  return prisma.post.create({
    data: {
      title: data.title,
      slug: data.slug,
      excerpt: data.excerpt,
      content: data.content,
      coverImage: data.coverImage || null,
      seoTitle: data.seoTitle || null,
      seoDescription: data.seoDescription || null,
      isPopular: data.isPopular ?? false,
      published: data.published ?? false,
      publishedAt: data.published ? new Date() : null,
    },
  });
}

export async function updatePost(id: number, data: z.infer<typeof postSchema>): Promise<Post> {
  const existing = await prisma.post.findUnique({ where: { id } });
  const publishedAt = data.published
    ? existing?.publishedAt ?? new Date()
    : null;

  return prisma.post.update({
    where: { id },
    data: {
      title: data.title,
      slug: data.slug,
      excerpt: data.excerpt,
      content: data.content,
      coverImage: data.coverImage || null,
      seoTitle: data.seoTitle || null,
      seoDescription: data.seoDescription || null,
      isPopular: data.isPopular ?? false,
      published: data.published ?? false,
      publishedAt,
    },
  });
}

export async function deletePost(id: number): Promise<void> {
  await prisma.post.delete({ where: { id } });
}

export async function countPublishedPosts(): Promise<number> {
  try {
    return await prisma.post.count({ where: { published: true } });
  } catch {
    return 0;
  }
}
