import { prisma } from "@/lib/prisma";
import type { FaqItem } from "@prisma/client";
import type { z } from "zod";
import type { faqSchema } from "@/lib/validators";

const FALLBACK_FAQS: FaqItem[] = [
  {
    id: 1,
    question: "هزینه دقیق اپلیکیشن یا وب‌سایت چطور مشخص می‌شود؟",
    answer:
      "قیمت نهایی به امکاناتی که نیاز دارید (مثل درگاه پرداخت، نقشه زنده، کارکرد آفلاین یا پنل اختصاصی) بستگی دارد. در برآوردگر پایین صفحه می‌توانید امکانات مدنظرتان را انتخاب کنید تا بازه تقریبی را ببینید و بعد از یک جلسه ۱۵ دقیقه‌ای قیمت قطعی و مکتوب دریافت کنید.",
    published: true,
    sortOrder: 1,
    createdAt: new Date("2026-12-01T00:00:00Z"),
    updatedAt: new Date("2026-12-01T00:00:00Z"),
  },
  {
    id: 2,
    question: "تفاوت کار مستقیم با شما نسبت به شرکت‌های نرم‌افزاری چیست؟",
    answer:
      "در شرکت‌های سنتی، صحبت شما از طریق مدیر فروش به برنامه‌نویسان کم‌تجربه منتقل می‌شود و هزینه سربار شرکت هم روی قیمت می‌آید. اینجا مستقیماً با خودم (برنامه‌نویس ارشد) در ارتباط هستید؛ سرعت اجرا بالاتر است، هزینه بهینه‌تر است و کیفیت کد تضمین می‌شود.",
    published: true,
    sortOrder: 2,
    createdAt: new Date("2026-12-01T00:00:00Z"),
    updatedAt: new Date("2026-12-01T00:00:00Z"),
  },
  {
    id: 3,
    question: "پرداخت هزینه و تحویل پروژه چطور انجام می‌شود؟",
    answer:
      "کل پروژه به ۳ یا ۴ فاز مشخص (Milestone) تقسیم می‌شود. تسویه هر مرحله فقط پس از مشاهده نسخه قابل تست (دموی واقعی روی گوشی یا وب) و تایید شما انجام می‌گیرد.",
    published: true,
    sortOrder: 3,
    createdAt: new Date("2026-12-01T00:00:00Z"),
    updatedAt: new Date("2026-12-01T00:00:00Z"),
  },
  {
    id: 4,
    question: "آیا مالکیت کامل سورس‌کد و دامنه در اختیار من خواهد بود؟",
    answer:
      "بله، ۱۰۰٪. از روز اول کدها روی مخزن Git اختصاصی شما ثبت می‌شوند و در پایان پروژه سورس‌کد تمیز، فایل‌های کلید انتشار و مستندات کامل به شما تحویل داده می‌شود.",
    published: true,
    sortOrder: 4,
    createdAt: new Date("2026-12-01T00:00:00Z"),
    updatedAt: new Date("2026-12-01T00:00:00Z"),
  },
];

export async function getPublishedFaqs(): Promise<FaqItem[]> {
  try {
    const items = await prisma.faqItem.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    });
    return items.length > 0 ? items : FALLBACK_FAQS;
  } catch {
    return FALLBACK_FAQS;
  }
}

export async function getAllFaqsAdmin(): Promise<FaqItem[]> {
  try {
    return await prisma.faqItem.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    });
  } catch {
    return [];
  }
}

export async function createFaq(data: z.infer<typeof faqSchema>): Promise<FaqItem> {
  return prisma.faqItem.create({
    data: {
      question: data.question,
      answer: data.answer,
      published: data.published ?? true,
      sortOrder: data.sortOrder ?? 0,
    },
  });
}

export async function updateFaq(id: number, data: z.infer<typeof faqSchema>): Promise<FaqItem> {
  return prisma.faqItem.update({
    where: { id },
    data: {
      question: data.question,
      answer: data.answer,
      published: data.published ?? true,
      sortOrder: data.sortOrder ?? 0,
    },
  });
}

export async function deleteFaq(id: number): Promise<void> {
  await prisma.faqItem.delete({ where: { id } });
}
