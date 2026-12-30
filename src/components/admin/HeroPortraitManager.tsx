"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  UploadCloud,
  RotateCcw,
  Save,
  SlidersHorizontal,
  Sparkles,
  ExternalLink,
  Check,
  Loader2,
  Move,
  ZoomIn,
} from "lucide-react";
import type { HeroPortraitConfig } from "@/services/hero-portrait.service";
import { HeroPortraitStage } from "@/components/public/HeroPortraitStage";
import { useToast } from "@/components/ui/Toast";

interface HeroPortraitManagerProps {
  initialConfig: HeroPortraitConfig;
  brandName: string;
  headline: string;
  heroBadge: string;
}

const POSITION_PRESETS: Array<{ value: string; label: string }> = [
  { value: "center top", label: "بالای وسط (پیشنهادی)" },
  { value: "center center", label: "مرکز کادر" },
  { value: "right top", label: "بالای راست" },
  { value: "left top", label: "بالای چپ" },
  { value: "center bottom", label: "پایین وسط" },
];

export function HeroPortraitManager({
  initialConfig,
  brandName,
  headline,
  heroBadge,
}: HeroPortraitManagerProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const [imageUrl, setImageUrl] = React.useState(initialConfig.imageUrl);
  const [objectPosition, setObjectPosition] = React.useState(
    initialConfig.objectPosition || "center top"
  );
  const [scale, setScale] = React.useState(initialConfig.scale ?? 1.0);
  const [uploading, setUploading] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [dragOver, setDragOver] = React.useState(false);

  const handleFileUpload = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("objectPosition", objectPosition);
      formData.append("scale", String(scale));

      const res = await fetch("/api/hero-portrait", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();

      if (!res.ok) {
        showToast(json.error || "خطا در آپلود تصویر پرتره", "error");
        return;
      }

      if (json.data) {
        setImageUrl(json.data.imageUrl);
        setObjectPosition(json.data.objectPosition || objectPosition);
        setScale(
          typeof json.data.scale === "number" ? json.data.scale : scale
        );
      }
      showToast("تصویر پرتره آپلود و در صفحه اول فعال شد.", "success");
      router.refresh();
    } catch {
      showToast("خطا در ارتباط با سرور هنگام آپلود", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleSaveSettings = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/hero-portrait", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageUrl,
          objectPosition,
          scale,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "خطا در ذخیره تنظیمات پرتره", "error");
        return;
      }
      if (json.data) {
        setImageUrl(json.data.imageUrl);
        setObjectPosition(json.data.objectPosition);
        setScale(json.data.scale);
      }
      showToast("تنظیمات و کادربندی پرتره ذخیره شد.", "success");
      router.refresh();
    } catch {
      showToast("خطا در ارتباط با سرور", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefault = () => {
    setImageUrl("/images/hero-portrait.jpg");
    setObjectPosition("center top");
    setScale(1.0);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827]">
            مدیریت تصویر پرتره صفحه اول
          </h1>
          <p className="text-sm text-[#4B5563] mt-1">
            هر تصویری آپلود کنید به‌طور خودکار با محوشدگی چهارطرفه و بج‌های شناور استودیو تلفیق می‌شود.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 px-4 py-2.5 min-h-[44px] text-xs font-bold text-[#111827] transition-colors"
          >
            <ExternalLink className="h-4 w-4 text-[#E54D32]" />
            <span>مشاهده روی سایت</span>
          </Link>

          <button
            type="button"
            disabled={saving || uploading}
            onClick={() => handleSaveSettings()}
            className="inline-flex items-center gap-2 rounded-full bg-[#D13E24] hover:bg-[#B8321B] disabled:opacity-60 text-white px-5 py-2.5 min-h-[44px] text-xs font-bold shadow-[0_8px_20px_rgba(229,77,50,0.22)] transition-colors cursor-pointer"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>ذخیره تغییرات پرتره</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Right Column: Upload & Framing Controls */}
        <form
          onSubmit={handleSaveSettings}
          className="xl:col-span-5 space-y-5"
        >
          {/* Dropzone Upload Card */}
          <section className="rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.03)] space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <span className="h-9 w-9 rounded-xl bg-[#FDF2EE] text-[#E54D32] flex items-center justify-center shrink-0">
                <UploadCloud className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-[#111827]">
                  آپلود تصویر جدید
                </h2>
                <p className="text-xs text-[#4B5563]">
                  فرمت‌های مجاز: JPG، PNG، WebP (حداکثر ۵ مگابایت)
                </p>
              </div>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const dropped = e.dataTransfer.files?.[0];
                if (dropped) void handleFileUpload(dropped);
              }}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              className={`rounded-2xl border-2 border-dashed p-6 text-center transition-colors cursor-pointer ${
                dragOver
                  ? "border-[#E54D32] bg-[#FDF2EE]"
                  : "border-slate-200 bg-slate-50/70 hover:border-[#E54D32]/60 hover:bg-[#FDF2EE]/40"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  const selected = e.target.files?.[0];
                  if (selected) void handleFileUpload(selected);
                  e.target.value = "";
                }}
              />
              <div className="flex flex-col items-center gap-2">
                {uploading ? (
                  <>
                    <Loader2 className="h-8 w-8 text-[#E54D32] animate-spin" />
                    <span className="text-sm font-bold text-[#111827]">
                      در حال آپلود و اعمال خودکار...
                    </span>
                  </>
                ) : (
                  <>
                    <div className="h-11 w-11 rounded-2xl bg-white border border-slate-200 text-[#E54D32] flex items-center justify-center shadow-xs">
                      <UploadCloud className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-bold text-[#111827]">
                      تصویر را اینجا بکشید یا برای انتخاب کلیک کنید
                    </span>
                    <span className="text-xs text-[#4B5563]">
                      به‌محض آپلود، تصویر روی پس‌زمینه استودیو محو می‌شود
                    </span>
                  </>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="portrait-url-input"
                className="block text-xs font-bold text-[#111827] mb-1.5"
              >
                یا آدرس مستقیم تصویر (URL / مسیر محلی)
              </label>
              <input
                id="portrait-url-input"
                type="text"
                dir="ltr"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="/images/hero-portrait.jpg"
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 min-h-[44px] text-sm text-[#111827] text-left outline-none focus:border-[#E54D32]"
              />
            </div>
          </section>

          {/* Framing & Zoom Controls */}
          <section className="rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.03)] space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="h-9 w-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-extrabold text-[#111827]">
                    تنظیم کادر و بزرگ‌نمایی
                  </h2>
                  <p className="text-xs text-[#4B5563]">
                    تغییرات را در پیش‌نمایش زنده بررسی کنید
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetDefault}
                className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#111827] hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>بازنشانی پیش‌فرض</span>
              </button>
            </div>

            {/* Object Position Presets */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#111827]">
                <Move className="h-3.5 w-3.5 text-[#E54D32]" />
                <span>نقطه تمرکز تصویر (Object Position)</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {POSITION_PRESETS.map((preset) => {
                  const selected = objectPosition === preset.value;
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => setObjectPosition(preset.value)}
                      className={`rounded-xl px-3 py-2 min-h-[40px] text-xs font-semibold border flex items-center justify-between gap-1.5 transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#FDF2EE] border-[#E54D32] text-[#B43820]"
                          : "bg-slate-50 border-slate-200 text-[#4B5563] hover:bg-slate-100"
                      }`}
                    >
                      <span className="truncate">{preset.label}</span>
                      {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scale Slider */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-[#111827]">
                <span className="flex items-center gap-1.5">
                  <ZoomIn className="h-3.5 w-3.5 text-[#E54D32]" />
                  <span>بزرگ‌نمایی پرتره (Scale)</span>
                </span>
                <span dir="ltr" className="rounded-lg bg-slate-100 px-2 py-0.5 font-mono text-[#111827]">
                  {scale.toFixed(2)}x
                </span>
              </div>
              <input
                type="range"
                min={0.85}
                max={1.6}
                step={0.05}
                value={scale}
                onChange={(e) => setScale(parseFloat(e.target.value))}
                className="w-full accent-[#E54D32] cursor-pointer"
                aria-label="بزرگ‌نمایی پرتره"
              />
              <div className="flex justify-between text-[11px] text-[#6B7280]" dir="ltr">
                <span>0.85x</span>
                <span>1.00x (اصلی)</span>
                <span>1.60x</span>
              </div>
            </div>
          </section>
        </form>

        {/* Left Column: Live Stage Preview */}
        <div className="xl:col-span-7 rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.03)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="h-9 w-9 rounded-xl bg-[#FDF2EE] text-[#E54D32] flex items-center justify-center shrink-0">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-[#111827]">
                  پیش‌نمایش زنده با افکت محو استودیویی
                </h2>
                <p className="text-xs text-[#4B5563]">
                  محوشدگی لبه‌ها و بج‌های شناور به‌طور خودکار روی هر تصویر اعمال می‌شوند
                </p>
              </div>
            </div>
          </div>

          {/* Preview Canvas matching #FAF6F0 hero background */}
          <div className="relative rounded-2xl bg-[#FAF6F0] border border-[#E7DDD2] overflow-hidden px-4 sm:px-8 pt-6 pb-4">
            <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4">
              <div className="hidden md:block md:col-span-4 space-y-2 text-right">
                <span className="inline-block rounded-full bg-[#FDF2EE] px-2.5 py-1 text-[10px] font-bold text-[#B43820]">
                  {heroBadge}
                </span>
                <div className="text-lg font-extrabold text-[#111827] leading-tight">
                  {headline}
                </div>
                <div className="text-xl font-black text-[#E54D32] leading-tight">
                  {brandName}
                </div>
                <p className="text-[11px] text-[#4B5563] leading-relaxed">
                  بخش راست تصویر به‌صورت نرم در پس‌زمینه متن محو می‌شود.
                </p>
              </div>

              <div className="md:col-span-8">
                <HeroPortraitStage
                  imageUrl={imageUrl}
                  objectPosition={objectPosition}
                  scale={scale}
                  alt={brandName}
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
