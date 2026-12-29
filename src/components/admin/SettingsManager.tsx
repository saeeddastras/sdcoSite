"use client";

import * as React from "react";
import { Save } from "lucide-react";
import type { SiteSettings } from "@prisma/client";
import { Button } from "@/components/ui/Button";
import { FileUploader } from "@/components/ui/FileUploader";
import { useToast } from "@/components/ui/Toast";

interface SettingsManagerProps {
  initialSettings: SiteSettings;
}

export function SettingsManager({ initialSettings }: SettingsManagerProps) {
  const { showToast } = useToast();
  const [saving, setSaving] = React.useState(false);
  const [form, setForm] = React.useState({
    brandName: initialSettings.brandName,
    heroImageUrl: initialSettings.heroImageUrl || "",
    headline: initialSettings.headline,
    shortBio: initialSettings.shortBio,
    longBio: initialSettings.longBio,
    availabilityStatus: initialSettings.availabilityStatus,
    availabilityText: initialSettings.availabilityText,
    nowText: initialSettings.nowText,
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
            تمامی متن‌های ورودی سایت، معرفی، فایل رایگان PDF و شبکه‌های ارتباطی را از اینجا کنترل کنید.
          </p>
        </div>
        <Button type="submit" loading={saving}>
          <Save className="h-4 w-4" />
          <span>ذخیره کل تنظیمات</span>
        </Button>
      </div>

      <section className="rounded-3xl bg-white border border-[#E7E1D8] p-6 space-y-4 shadow-sm">
        <h2 className="text-base font-extrabold text-[#1C1917] pb-3 border-b border-[#E7E1D8]">
          هویت برند و بخش ورودی (Hero)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">نام برند / توسعه‌دهنده *</label>
            <input
              type="text"
              required
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">متن وضعیت پذیرش پروژه *</label>
            <input
              type="text"
              required
              value={form.availabilityText}
              onChange={(e) => setForm({ ...form, availabilityText: e.target.value })}
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
            />
          </div>
        </div>

        <FileUploader
          label="تصویر پرتره شما یا تصویر برند (صفحه اول)"
          accept="image/jpeg,image/png,image/webp"
          value={form.heroImageUrl}
          onChange={(url) => setForm({ ...form, heroImageUrl: url })}
          hint="نسبت عمودی (۳:۴) پیشنهادی — فرمت JPG / PNG / WebP حداکثر ۵ مگابایت"
        />

        <label className="inline-flex items-center gap-2 text-sm text-[#1C1917] cursor-pointer">
          <input
            type="checkbox"
            checked={form.availabilityStatus}
            onChange={(e) => setForm({ ...form, availabilityStatus: e.target.checked })}
            className="h-4 w-4 accent-emerald-600"
          />
          <span>وضعیت پذیرش پروژه فعال باشد (چراغ سبز چشمک‌زن)</span>
        </label>

        <div>
          <label className="block text-xs font-bold text-[#1C1917] mb-1.5">تیتر اصلی H1 *</label>
          <textarea
            rows={2}
            required
            value={form.headline}
            onChange={(e) => setForm({ ...form, headline: e.target.value })}
            className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#1C1917] mb-1.5">متن معرفی ورودی (Short Bio) *</label>
          <textarea
            rows={3}
            required
            value={form.shortBio}
            onChange={(e) => setForm({ ...form, shortBio: e.target.value })}
            className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#1C1917] mb-1.5">توضیح تکمیلی درباره شما (Long Bio) *</label>
          <textarea
            rows={4}
            required
            value={form.longBio}
            onChange={(e) => setForm({ ...form, longBio: e.target.value })}
            className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
          />
        </div>
      </section>

      <section className="rounded-3xl bg-white border border-[#E7E1D8] p-6 space-y-4 shadow-sm">
        <h2 className="text-base font-extrabold text-[#1C1917] pb-3 border-b border-[#E7E1D8]">
          فایل هدیه / چک‌لیست رایگان (Lead Magnet)
        </h2>

        <div>
          <label className="block text-xs font-bold text-[#1C1917] mb-1.5">عنوان پیشنهاد رایگان *</label>
          <input
            type="text"
            required
            value={form.leadMagnetTitle}
            onChange={(e) => setForm({ ...form, leadMagnetTitle: e.target.value })}
            className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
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
          <label className="block text-xs font-bold text-[#1C1917] mb-1.5">
            یا وارد کردن لینک مستقیم / انکر (اختیاری)
          </label>
          <input
            type="text"
            dir="ltr"
            value={form.leadMagnetUrl}
            onChange={(e) => setForm({ ...form, leadMagnetUrl: e.target.value })}
            placeholder="/uploads/checklist.pdf یا #contact"
            className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] text-left outline-none focus:border-[#D95D39]"
          />
        </div>
      </section>

      <section className="rounded-3xl bg-white border border-[#E7E1D8] p-6 space-y-4 shadow-sm">
        <h2 className="text-base font-extrabold text-[#1C1917] pb-3 border-b border-[#E7E1D8]">
          راه‌های ارتباط مستقیم و شبکه‌های اجتماعی
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">لینک تلگرام</label>
            <input
              type="url"
              dir="ltr"
              value={form.telegramUrl}
              onChange={(e) => setForm({ ...form, telegramUrl: e.target.value })}
              placeholder="https://t.me/username"
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] text-left outline-none focus:border-[#D95D39]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">لینک واتساپ</label>
            <input
              type="url"
              dir="ltr"
              value={form.whatsappUrl}
              onChange={(e) => setForm({ ...form, whatsappUrl: e.target.value })}
              placeholder="https://wa.me/989..."
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] text-left outline-none focus:border-[#D95D39]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">شماره تماس</label>
            <input
              type="text"
              dir="ltr"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="0915..."
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] text-left outline-none focus:border-[#D95D39]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">لینک گیت‌هاب (GitHub)</label>
            <input
              type="url"
              dir="ltr"
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              placeholder="https://github.com/username"
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] text-left outline-none focus:border-[#D95D39]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">لینک لینکدین (LinkedIn)</label>
            <input
              type="url"
              dir="ltr"
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              placeholder="https://linkedin.com/in/username"
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] text-left outline-none focus:border-[#D95D39]"
            />
          </div>
        </div>
      </section>
    </form>
  );
}
