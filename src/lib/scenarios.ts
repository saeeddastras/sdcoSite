export interface ProjectScenario {
  id: "idea" | "business" | "rescue" | "consult";
  title: string;
  value: string;
  desc: string;
  ctaLabel: string;
}

export const PROJECT_SCENARIOS: ProjectScenario[] = [
  {
    id: "idea",
    title: "ایده تازه‌ای در ذهن دارید؟",
    value: "ایده جدید دارم و می‌خواهم از صفر بسازیم",
    desc: "کمک می‌کنم سریع و بدون هزینه‌تراشی اضافه اولین نسخه واقعی را بسازیم و وارد بازار شوید.",
    ctaLabel: "شروع از ایده",
  },
  {
    id: "business",
    title: "کسب‌وکار فعال دارید؟",
    value: "کسب‌وکار فعال دارم و اپلیکیشن یا سایت می‌خواهم",
    desc: "اپلیکیشن موبایل و وب‌سایت اختصاصی می‌سازیم تا فروش و خدمات شما راحت‌تر و حرفه‌ای‌تر شود.",
    ctaLabel: "سفارش برای کسب‌وکار",
  },
  {
    id: "rescue",
    title: "پروژه نیمه‌کاره یا کند دارید؟",
    value: "پروژه نیمه‌کاره یا کند دارم و نیاز به ارتقا دارد",
    desc: "اپلیکیشن یا سایت فعلی‌تان را بررسی می‌کنم، خطاها را رفع می‌کنم و سرعت و کیفیت را برمی‌گردانم.",
    ctaLabel: "بهبود پروژه فعلی",
  },
  {
    id: "consult",
    title: "فعلاً فقط مشاوره و هم‌فکری می‌خواهم",
    value: "فعلاً فقط مشاوره و هم‌فکری می‌خواهم",
    desc: "با هم مسیر فنی و گزینه‌های پیشِ رو را بررسی می‌کنیم تا تصمیم بهتری بگیرید.",
    ctaLabel: "رزرو مشاوره",
  },
];

export const UNSURE_PLATFORM_OPTION = "مطمئن نیستم، پیشنهاد بدهید";

export const PLATFORM_OPTIONS = [
  "اپلیکیشن موبایل (اندروید و آیفون)",
  "وب‌سایت و پنل مدیریت اختصاصی",
  "پکیج کامل اپ موبایل + وب‌سایت (با قابلیت آفلاین)",
  UNSURE_PLATFORM_OPTION,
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
