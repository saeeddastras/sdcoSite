"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Save, Image as ImageIcon } from "lucide-react";
import type { StudioSiteSettings } from "@/services/settings.service";
import { Button } from "@/components/ui/Button";
import { FileUploader } from "@/components/ui/FileUploader";
import { useToast } from "@/components/ui/Toast";

interface SettingsManagerProps {
  initialSettings: StudioSiteSettings;
}

export function SettingsManager({ initialSettings }: SettingsManagerProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const [saving, setSaving] = React.useState(false);
  const [form, setForm] = React.useState({
    brandName: initialSettings.brandName,
    brandSubtitle: initialSettings.brandSubtitle || "توسعه‌دهنده ارشد موبایل و وب",
    heroBadge: initialSettings.heroBadge || "مهندسی و توسعه اختصاصی نرم‌افزار",
    heroImageUrl: initialSettings.heroImageUrl || "",
    heroPortraitPosition: initialSettings.heroPortraitPosition || "center top",
    heroPortraitScale: initialSettings.heroPortraitScale ?? 1.0,
    headline: initialSettings.headline,
    shortBio: initialSettings.shortBio,
    longBio: initialSettings.longBio,
    leadMagnetTitle: initialSettings.leadMagnetTitle,
    leadMagnetUrl: initialSettings.leadMagnetUrl || "",
    telegramUrl: initialSettings.telegramUrl || "",
    whatsappUrl: initialSettings.whatsappUrl || "",
    phone: initialSettings.phone || "",
    githubUrl: initialSettings.githubUrl || "",
    linkedinUrl: initialSettings.linkedinUrl || "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "خطا در ذخیره تنظیمات", "error");
        return;
      }
      showToast("تنظیمات برند شخصی و لینک‌ها با موفقیت ذخیره شد.", "success");
      router.refresh();
    } catch {
      showToast("خطا در ارتباط با سرور", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1C1917]">تنظیمات برند، متن‌ها و لینک‌ها</h1>
          <p className="text-sm text-[#57534E] mt-1">
            تمامی متن‌های صفحه اول، معرفی شما، فایل رایگان PDF و راه‌های ارتباطی مستقیماً با سایت همگام هستند.
          </p>
        </div>
        <Button type="submit" loading={saving}>
          <Save className="h-4 w-4" />
          <span>ذخیره کل تنظیمات</span>
        </Button>
      </div>

      <section className="rounded-3xl bg-white border border-[#E7DDD2] p-6 space-y-4">
        <h2 className="text-base font-extrabold text-[#1C1917] pb-3 border-b border-[#E7DDD2]">
          هویت برند و بخش ابتدایی صفحه اول (Hero و درباره من)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="setting-brand-name" className="block text-xs font-bold text-[#111827] mb-1.5">
              نام برند / نام شما * (نمایش در هدر و خط دوم تیتر صفحه اول)
            </label>
            <input
              id="setting-brand-name"
              type="text"
              required
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className="w-full rounded-xl bg-[#FAFAFC] border border-slate-200 px-3.5 py-2.5 min-h-[44px] text-sm text-[#111827] outline-none focus:border-[#E54D32]"
            />
          </div>

          <div>
            <label htmlFor="setting-brand-subtitle" className="block text-xs font-bold text-[#111827] mb-1.5">
              سمت / زیرعنوان کنار نام در هدر *
            </label>
            <input
              id="setting-brand-subtitle"
              type="text"
              required
              value={form.brandSubtitle}
              onChange={(e) => setForm({ ...form, brandSubtitle: e.target.value })}
              className="w-full rounded-xl bg-[#FAFAFC] border border-slate-200 px-3.5 py-2.5 min-h-[44px] text-sm text-[#111827] outline-none focus:border-[#E54D32]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="setting-hero-badge" className="block text-xs font-bold text-[#111827] mb-1.5">
              برچسب بالای تیتر صفحه اول *
            </label>
            <input
              id="setting-hero-badge"
              type="text"
              required
              value={form.heroBadge}
              onChange={(e) => setForm({ ...form, heroBadge: e.target.value })}
              placeholder="مهندسی و توسعه اختصاصی نرم‌افزار"
              className="w-full rounded-xl bg-[#FAFAFC] border border-slate-200 px-3.5 py-2.5 min-h-[44px] text-sm text-[#111827] outline-none focus:border-[#E54D32]"
            />
          </div>

          <div>
            <label htmlFor="setting-headline" className="block text-xs font-bold text-[#111827] mb-1.5">
              تیتر رسمی خط اول صفحه اول (H1) *
            </label>
            <input
              id="setting-headline"
              type="text"
              required
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              placeholder="توسعه‌دهنده ارشد موبایل و وب"
              className="w-full rounded-xl bg-[#FAFAFC] border border-slate-200 px-3.5 py-2.5 min-h-[44px] text-sm text-[#111827] outline-none focus:border-[#E54D32]"
            />
          </div>
        </div>

        <FileUploader
          label="تصویر پرتره شما (نمایش در بخش اول صفحه)"
          accept="image/jpeg,image/png,image/webp"
          value={form.heroImageUrl}
          onChange={(url) => setForm({ ...form, heroImageUrl: url })}
          hint="پیشنهاد می‌شود برای تنظیم کادر، بزرگ‌نمایی و مشاهده پیش‌نمایش محوشدگی چهارطرفه از پنل اختصاصی پرتره استفاده کنید"
        />

        <div className="rounded-2xl bg-[#FDF2EE]/70 border border-[#E54D32]/20 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#4B5563]">
            برای آپلود سریع پرتره و تنظیم کادربندی با پیش‌نمایش زنده افکت محو استودیویی:
          </div>
          <Link
            href="/admin/portrait"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 hover:border-[#E54D32] px-3 py-1.5 text-xs font-bold text-[#111827] transition-colors"
          >
            <ImageIcon className="h-3.5 w-3.5 text-[#E54D32]" />
            <span>باز کردن پنل اختصاصی پرتره</span>
          </Link>
        </div>

        <div>
          <label htmlFor="setting-short-bio" className="block text-xs font-bold text-[#111827] mb-1.5">
            توضیحات معرفی دوخطی از خودتان * (زیر تیتر صفحه اول، درباره من و متای سئو — کلید Enter خط‌ها را تفکیک می‌کند)
          </label>
          <textarea
            id="setting-short-bio"
            rows={2}
            required
            value={form.shortBio}
            onChange={(e) => setForm({ ...form, shortBio: e.target.value })}
            className="w-full rounded-xl bg-[#FAFAFC] border border-slate-200 px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#E54D32]"
          />
        </div>

        <div>
          <label htmlFor="setting-long-bio" className="block text-xs font-bold text-[#1C1917] mb-1.5">
            معرفی و سوابق تکمیلی (نمایش در بخش درباره من) *
          </label>
          <textarea
            id="setting-long-bio"
            rows={4}
            required
            value={form.longBio}
            onChange={(e) => setForm({ ...form, longBio: e.target.value })}
            className="w-full rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#C24927]"
          />
        </div>
      </section>

      <section className="rounded-3xl bg-white border border-[#E7DDD2] p-6 space-y-4">
        <div className="pb-3 border-b border-[#E7DDD2]">
          <h2 className="text-base font-extrabold text-[#1C1917]">
            فایل هدیه / چک‌لیست رایگان (بخش تماس)
          </h2>
          <p className="text-xs text-[#57534E] mt-1">
            تا زمانی که فایل PDF واقعی آپلود نشود یا لینک دانلود معتبر ثبت نشود، کارت دانلود در سایت مخفی می‌ماند.
          </p>
        </div>

        <div>
          <label htmlFor="setting-lead-title" className="block text-xs font-bold text-[#1C1917] mb-1.5">
            عنوان پیشنهاد رایگان *
          </label>
          <input
            id="setting-lead-title"
            type="text"
            required
            value={form.leadMagnetTitle}
            onChange={(e) => setForm({ ...form, leadMagnetTitle: e.target.value })}
            className="w-full rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] px-3.5 py-2.5 min-h-[44px] text-sm text-[#1C1917] outline-none focus:border-[#C24927]"
          />
        </div>

        <FileUploader
          label="آپلود فایل PDF (چک‌لیست یا رزومه)"
          accept="application/pdf"
          value={form.leadMagnetUrl}
          onChange={(url) => setForm({ ...form, leadMagnetUrl: url })}
          hint="فقط فایل PDF حداکثر ۱۰ مگابایت"
        />

        <div>
          <label htmlFor="setting-lead-url" className="block text-xs font-bold text-[#1C1917] mb-1.5">
            یا وارد کردن لینک مستقیم فایل (اختیاری)
          </label>
          <input
            id="setting-lead-url"
            type="text"
            dir="ltr"
            value={form.leadMagnetUrl}
            onChange={(e) => setForm({ ...form, leadMagnetUrl: e.target.value })}
            placeholder="/uploads/checklist.pdf یا https://..."
            className="w-full rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] px-3.5 py-2.5 min-h-[44px] text-sm text-[#1C1917] text-left outline-none focus:border-[#C24927]"
          />
        </div>
      </section>

      <section className="rounded-3xl bg-white border border-[#E7DDD2] p-6 space-y-4">
        <div className="pb-3 border-b border-[#E7DDD2]">
          <h2 className="text-base font-extrabold text-[#1C1917]">
            راه‌های ارتباط مستقیم و شبکه‌های اجتماعی
          </h2>
          <p className="text-xs text-[#57534E] mt-1">
            هر موردی که خالی باشد به‌طور خودکار در سایت مخفی می‌شود تا لینک ناقصی به کاربر نمایش داده نشود.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="setting-telegram" className="block text-xs font-bold text-[#1C1917] mb-1.5">لینک تلگرام</label>
            <input
              id="setting-telegram"
              type="url"
              dir="ltr"
              value={form.telegramUrl}
              onChange={(e) => setForm({ ...form, telegramUrl: e.target.value })}
              placeholder="https://t.me/username"
              className="w-full rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] px-3.5 py-2.5 min-h-[44px] text-sm text-[#1C1917] text-left outline-none focus:border-[#C24927]"
            />
          </div>
          <div>
            <label htmlFor="setting-whatsapp" className="block text-xs font-bold text-[#1C1917] mb-1.5">لینک واتساپ</label>
            <input
              id="setting-whatsapp"
              type="url"
              dir="ltr"
              value={form.whatsappUrl}
              onChange={(e) => setForm({ ...form, whatsappUrl: e.target.value })}
              placeholder="https://wa.me/989..."
              className="w-full rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] px-3.5 py-2.5 min-h-[44px] text-sm text-[#1C1917] text-left outline-none focus:border-[#C24927]"
            />
          </div>
          <div>
            <label htmlFor="setting-phone" className="block text-xs font-bold text-[#1C1917] mb-1.5">شماره تماس</label>
            <input
              id="setting-phone"
              type="text"
              dir="ltr"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="0915..."
              className="w-full rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] px-3.5 py-2.5 min-h-[44px] text-sm text-[#1C1917] text-left outline-none focus:border-[#C24927]"
            />
          </div>
          <div>
            <label htmlFor="setting-github" className="block text-xs font-bold text-[#1C1917] mb-1.5">لینک گیت‌هاب (GitHub)</label>
            <input
              id="setting-github"
              type="url"
              dir="ltr"
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              placeholder="https://github.com/username"
              className="w-full rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] px-3.5 py-2.5 min-h-[44px] text-sm text-[#1C1917] text-left outline-none focus:border-[#C24927]"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="setting-linkedin" className="block text-xs font-bold text-[#1C1917] mb-1.5">لینک لینکدین (LinkedIn)</label>
            <input
              id="setting-linkedin"
              type="url"
              dir="ltr"
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              placeholder="https://linkedin.com/in/username"
              className="w-full rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] px-3.5 py-2.5 min-h-[44px] text-sm text-[#1C1917] text-left outline-none focus:border-[#C24927]"
            />
          </div>
        </div>
      </section>
    </form>
  );
}