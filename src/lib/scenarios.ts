export type OrderStageId =
  | "grow-business"
  | "new-idea"
  | "organize-system"
  | "upgrade-rescue"
  | "just-explore";

export interface OrderStage {
  id: OrderStageId;
  title: string;
  shortLabel: string;
  outcome: string;
  deliverables: readonly string[];
}

export const ORDER_STAGES: readonly OrderStage[] = [
  {
    id: "grow-business",
    title: "کسب‌وکار فعال دارم و می‌خواهم آنلاین شوم",
    shortLabel: "فروش یا نوبت‌دهی آنلاین",
    outcome: "تمرکز بر جذب مشتری، سفارش‌گیری راحت و پنل مدیریت ساده فارسی",
    deliverables: [
      "طراحی اختصاصی با نام و هویت برند شما",
      "درگاه پرداخت، پیامک یا سیستم رزرو نوبت",
      "پنل فارسی برای تغییر قیمت و پیگیری سفارش",
    ],
  },
  {
    id: "new-idea",
    title: "ایده جدیدی دارم و می‌خواهم از صفر بسازم",
    shortLabel: "ساخت نسخه اول (MVP)",
    outcome: "ساخت سریع و کم‌ریسک اولین نسخه واقعی برای ورود مطمئن به بازار",
    deliverables: [
      "تحلیل و ساده‌سازی ایده برای کاهش هزینه شروع",
      "دموی هفتگی واقعی روی گوشی یا مرورگر شما",
      "معماری استاندارد و آماده توسعه در آینده",
    ],
  },
  {
    id: "organize-system",
    title: "کارها شلوغ شده و سیستم یکپارچه می‌خواهم",
    shortLabel: "نظم‌دهی به جای اکسل و دفترچه",
    outcome: "یکپارچه‌سازی فاکتور، انبار، مشتریان و تیم کاری در یک سیستم اختصاصی",
    deliverables: [
      "ساخت پنل اختصاصی دقیقاً مطابق روال کار شما",
      "امکان کارکرد تیم میدانی حتی با اینترنت ضعیف",
      "گزارش‌گیری دقیق و بدون خطاهای دستی",
    ],
  },
  {
    id: "upgrade-rescue",
    title: "سایت یا اپ نیمه‌کاره، کند یا پرخطا دارم",
    shortLabel: "بهبود و تکمیل پروژه فعلی",
    outcome: "بررسی فنی کد فعلی، رفع کندی و باگ‌ها و رساندن پروژه به نسخه پایدار",
    deliverables: [
      "عیب‌یابی کامل و شفاف‌سازی وضعیت فعلی",
      "بهینه‌سازی سرعت، امنیت و ظاهر کاربری",
      "تکمیل بخش‌های ناتمام بدون دوباره‌کاری اضافه",
    ],
  },
  {
    id: "just-explore",
    title: "هنوز مطمئن نیستم چه چیزی لازم دارم",
    shortLabel: "هم‌فکری و پیشنهاد مسیر",
    outcome: "گفتگوی ساده بدون پیش‌فرض تا بهترین و به‌صرفه‌ترین مسیر را پیدا کنیم",
    deliverables: [
      "بررسی نیاز واقعی بدون اصطلاحات پیچیده فنی",
      "معرفی ساده‌ترین گزینه مناسب بودجه و هدف شما",
      "برآورد شفاف مراحل پیش از هرگونه تصمیم",
    ],
  },
] as const;

export const UNSURE_PLATFORM_OPTION = "مطمئن نیستم، پیشنهاد بدهید";

export const ORDER_PRODUCTS = [
  "وب‌سایت یا فروشگاه اختصاصی",
  "اپلیکیشن موبایل (اندروید و آیفون)",
  "سیستم مدیریت و پنل اختصاصی",
  UNSURE_PLATFORM_OPTION,
] as const;

export const ORDER_TIMELINES = [
  { id: "urgent", label: "فوری — شروع در همین هفته" },
  { id: "normal", label: "عادی — طی ۲ تا ۴ هفته آینده" },
  { id: "planning", label: "در حال برنامه‌ریزی و برآورد" },
] as const;

export const CONTACT_CHANNELS = [
  { id: "تلگرام", label: "تلگرام" },
  { id: "واتساپ", label: "واتساپ" },
  { id: "تماس تلفنی", label: "تماس تلفنی" },
  { id: "فرقی نمی‌کند", label: "هر روشی راحت‌ترید" },
] as const;

export function isRealDownloadUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith("#")) return false;
  return (
    /^https?:\/\//i.test(trimmed) ||
    trimmed.startsWith("/uploads/") ||
    /\.pdf($|\?)/i.test(trimmed)
  );
}

const PLACEHOLDER_CONTACTS = [
  "09150000000",
  "989150000000",
  "09120000000",
  "989120000000",
];

export function isConfiguredContact(value?: string | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed === "#") return false;
  return !PLACEHOLDER_CONTACTS.some((p) => trimmed.includes(p));
}
