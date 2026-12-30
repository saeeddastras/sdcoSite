import { z } from "zod";

const optionalUrlOrPath = z
  .string()
  .trim()
  .refine(
    (val) => val === "" || val.startsWith("/") || val.startsWith("#") || /^https?:\/\//i.test(val),
    { message: "آدرس باید با http://، https://، / یا # شروع شود" }
  )
  .optional()
  .or(z.literal(""));

export const loginSchema = z.object({
  email: z.string().trim().email("فرمت ایمیل معتبر نیست"),
  password: z.string().min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد"),
});

export const projectSchema = z.object({
  title: z.string().trim().min(3, "عنوان پروژه حداقل ۳ کاراکتر باشد"),
  slug: z
    .string()
    .trim()
    .min(2, "اسلاگ معتبر وارد کنید")
    .regex(/^[a-z0-9-]+$/, "اسلاگ فقط می‌تواند شامل حروف کوچک انگلیسی، عدد و خط تیره باشد"),
  summary: z.string().trim().min(10, "خلاصه پروژه حداقل ۱۰ کاراکتر باشد"),
  challenge: z.string().trim().min(10, "شرح چالش پروژه الزامی است"),
  solution: z.string().trim().min(10, "شرح راه‌حل معماری الزامی است"),
  result: z.string().trim().min(5, "شرح نتیجه تجاری/عددی الزامی است"),
  techStack: z.string().trim().min(2, "حداقل یک تکنولوژی وارد کنید"),
  coverImage: optionalUrlOrPath,
  galleryImages: z.array(z.string().trim().min(1)).optional().default([]),
  demoUrl: optionalUrlOrPath,
  storeUrl: optionalUrlOrPath,
  featured: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().min(0).max(9999).optional().default(0),
});

export const postSchema = z.object({
  title: z.string().trim().min(3, "عنوان مقاله حداقل ۳ کاراکتر باشد"),
  slug: z
    .string()
    .trim()
    .min(2, "اسلاگ معتبر وارد کنید")
    .regex(/^[a-z0-9-]+$/, "اسلاگ فقط می‌تواند شامل حروف کوچک انگلیسی، عدد و خط تیره باشد"),
  excerpt: z.string().trim().min(10, "خلاصه مقاله حداقل ۱۰ کاراکتر باشد"),
  content: z.string().trim().min(20, "متن مقاله حداقل ۲۰ کاراکتر باشد"),
  coverImage: optionalUrlOrPath,
  seoTitle: z.string().trim().max(160).optional().or(z.literal("")),
  seoDescription: z.string().trim().max(320).optional().or(z.literal("")),
  isPopular: z.boolean().optional().default(false),
  published: z.boolean().optional().default(false),
});

export const experienceSchema = z.object({
  role: z.string().trim().min(2, "عنوان سمت الزامی است"),
  company: z.string().trim().min(2, "نام شرکت یا سازمان الزامی است"),
  period: z.string().trim().min(2, "بازه زمانی الزامی است"),
  description: z.string().trim().min(10, "توضیحات سابقه کاری حداقل ۱۰ کاراکتر باشد"),
  techStack: z.string().trim().optional().or(z.literal("")),
  sortOrder: z.coerce.number().int().min(0).max(9999).optional().default(0),
});

export const testimonialSchema = z.object({
  authorName: z.string().trim().min(2, "نام کارفرما الزامی است").max(100),
  authorRole: z.string().trim().min(2, "سمت کارفرما الزامی است").max(120),
  quote: z.string().trim().min(10, "متن نظر حداقل ۱۰ کاراکتر باشد").max(1000),
  avatarUrl: optionalUrlOrPath,
  published: z.boolean().optional().default(true),
});

export const publicTestimonialSchema = z.object({
  authorName: z.string().trim().min(2, "لطفاً نام خود را وارد کنید (حداقل ۲ حرف).").max(100),
  authorRole: z.string().trim().min(2, "لطفاً نام کسب‌وکار یا سمت خود را وارد کنید.").max(120),
  quote: z.string().trim().min(10, "لطفاً دیدگاه خود را بنویسید (حداقل ۱۰ کاراکتر).").max(1000),
});

export const estimatorDataSchema = z
  .object({
    platform: z.string().trim().max(120),
    features: z.array(z.string().trim().max(120)).default([]),
    estimatedPrice: z.string().trim().max(120),
    estimatedTime: z.string().trim().max(120),
  })
  .optional()
  .nullable();

export const inquiryCreateSchema = z.object({
  name: z.string().trim().min(2, "لطفاً نام خود را وارد کنید").max(120),
  contactInfo: z.string().trim().min(3, "شماره تماس، آیدی تلگرام یا ایمیل الزامی است").max(160),
  projectType: z.string().trim().min(2, "نوع پروژه را انتخاب کنید").max(120),
  budget: z.string().trim().min(2, "محدوده بودجه را انتخاب کنید").max(120),
  message: z.string().trim().min(2, "لطفاً شرح کوتاهی از نیاز خود بنویسید").max(4000),
  estimatorData: estimatorDataSchema,
});

export const packageSchema = z.object({
  title: z.string().trim().min(2, "عنوان پکیج الزامی است").max(140),
  subtitle: z.string().trim().min(4, "توضیح کوتاه پکیج الزامی است").max(300),
  priceText: z.string().trim().min(2, "متن قیمت الزامی است").max(100),
  deliveryTime: z.string().trim().min(2, "زمان تحویل الزامی است").max(100),
  features: z.array(z.string().trim().min(2)).min(1, "حداقل یک ویژگی وارد کنید"),
  ctaText: z.string().trim().min(2, "متن دکمه الزامی است").max(80).default("برآورد و سفارش"),
  isPopular: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().min(0).max(999).optional().default(0),
});

export const faqSchema = z.object({
  question: z.string().trim().min(4, "متن سوال الزامی است").max(300),
  answer: z.string().trim().min(8, "پاسخ سوال الزامی است").max(2000),
  published: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().min(0).max(999).optional().default(0),
});

export const inquiryUpdateSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "ARCHIVED"]).optional(),
  isRead: z.boolean().optional(),
});

export const heroPortraitSchema = z.object({
  imageUrl: optionalUrlOrPath,
  objectPosition: z
    .string()
    .trim()
    .min(2)
    .max(40)
    .regex(/^[a-zA-Z0-9%\s.-]+$/, "مقدار موقعیت تصویر نامعتبر است")
    .default("center top"),
  scale: z.coerce.number().min(0.8).max(2.0).default(1.0),
});

export const siteSettingsSchema = z.object({
  brandName: z.string().trim().min(2, "نام برند الزامی است").max(120),
  brandSubtitle: z
    .string()
    .trim()
    .min(2, "زیرعنوان برند الزامی است")
    .max(120)
    .optional()
    .default("توسعه‌دهنده ارشد موبایل و وب"),
  heroBadge: z
    .string()
    .trim()
    .min(2, "برچسب بالای تیتر الزامی است")
    .max(120)
    .optional()
    .default("مهندسی و توسعه اختصاصی نرم‌افزار"),
  heroImageUrl: optionalUrlOrPath,
  heroPortraitPosition: z.string().trim().max(40).optional().default("center top"),
  heroPortraitScale: z.coerce.number().min(0.8).max(2.0).optional().default(1.0),
  headline: z.string().trim().min(5, "تیتر اصلی الزامی است"),
  shortBio: z.string().trim().min(10, "معرفی کوتاه الزامی است"),
  longBio: z.string().trim().min(20, "داستان کامل‌تر الزامی است"),
  leadMagnetTitle: z.string().trim().min(5, "عنوان فایل/چک‌لیست رایگان الزامی است").max(220),
  leadMagnetUrl: optionalUrlOrPath,
  telegramUrl: optionalUrlOrPath,
  whatsappUrl: optionalUrlOrPath,
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  githubUrl: optionalUrlOrPath,
  linkedinUrl: optionalUrlOrPath,
});

export function slugifyEnglish(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
