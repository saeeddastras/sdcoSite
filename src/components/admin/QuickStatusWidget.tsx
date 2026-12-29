"use client";

import * as React from "react";
import { Radio, Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

interface QuickStatusWidgetProps {
  initialStatus: boolean;
  initialAvailabilityText: string;
  initialNowText: string;
}

export function QuickStatusWidget({
  initialStatus,
  initialAvailabilityText,
  initialNowText,
}: QuickStatusWidgetProps) {
  const { showToast } = useToast();
  const [availabilityStatus, setAvailabilityStatus] = React.useState(initialStatus);
  const [availabilityText, setAvailabilityText] = React.useState(initialAvailabilityText);
  const [nowText, setNowText] = React.useState(initialNowText);
  const [saving, setSaving] = React.useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ availabilityStatus, availabilityText, nowText }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "خطا در ذخیره وضعیت", "error");
        return;
      }
      showToast("وضعیت پذیرش پروژه با موفقیت به‌روزرسانی شد.", "success");
    } catch {
      showToast("خطا در ارتباط با سرور.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-3xl bg-white border border-[#E7E1D8] p-6 space-y-5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="h-9 w-9 rounded-xl bg-[#D95D39]/10 border border-[#D95D39]/25 flex items-center justify-center text-[#D95D39]">
            <Radio className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-base font-extrabold text-[#1C1917]">وضعیت پذیرش پروژه (بالای صفحه اول)</h2>
            <p className="text-xs text-[#57534E]">
              با تغییر این بخش، بج پذیرش پروژه در صفحه اول فوراً به‌روزرسانی می‌شود.
            </p>
          </div>
        </div>

        <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={availabilityStatus}
            onChange={(e) => setAvailabilityStatus(e.target.checked)}
            className="h-4 w-4 accent-emerald-600 rounded"
          />
          <span className="text-xs font-bold text-[#1C1917]">
            {availabilityStatus ? "پذیرش پروژه فعال (چراغ سبز)" : "ظرفیت تکمیل"}
          </span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#1C1917] mb-1.5">
            متن نوار پذیرش پروژه
          </label>
          <input
            type="text"
            value={availabilityText}
            onChange={(e) => setAvailabilityText(e.target.value)}
            className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] focus:border-[#D95D39] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#1C1917] mb-1.5">
            یادداشت کوتاه وضعیت
          </label>
          <input
            type="text"
            value={nowText}
            onChange={(e) => setNowText(e.target.value)}
            className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] focus:border-[#D95D39] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="submit" size="sm" loading={saving}>
          <Save className="h-4 w-4" />
          <span>ذخیره فوری وضعیت</span>
        </Button>
      </div>
    </form>
  );
}
