"use client";

import * as React from "react";
import { MailOpen, Mail, Trash2 } from "lucide-react";
import type { Inquiry } from "@prisma/client";
import { formatPersianDate } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

interface InquiriesInboxProps {
  initialInquiries: Inquiry[];
}

type FilterKey = "ALL" | "UNREAD" | "NEW" | "CONTACTED" | "ARCHIVED";

export function InquiriesInbox({ initialInquiries }: InquiriesInboxProps) {
  const { showToast } = useToast();
  const [inquiries, setInquiries] = React.useState<Inquiry[]>(initialInquiries);
  const [filter, setFilter] = React.useState<FilterKey>("ALL");

  const filtered = inquiries.filter((item) => {
    if (filter === "UNREAD") return !item.isRead;
    if (filter === "NEW" || filter === "CONTACTED" || filter === "ARCHIVED") {
      return item.status === filter;
    }
    return true;
  });

  const patchInquiry = async (
    id: number,
    payload: { status?: "NEW" | "CONTACTED" | "ARCHIVED"; isRead?: boolean }
  ) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        showToast("خطا در به‌روزرسانی درخواست", "error");
        return;
      }
      const { data } = await res.json();
      setInquiries((prev) => prev.map((inq) => (inq.id === id ? data : inq)));
      showToast("وضعیت درخواست به‌روزرسانی شد.", "success");
    } catch {
      showToast("خطا در ارتباط با سرور", "error");
    }
  };

  const deleteItem = async (id: number) => {
    if (!confirm("این درخواست به‌صورت دائمی حذف شود؟")) return;
    const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setInquiries((prev) => prev.filter((item) => item.id !== id));
      showToast("درخواست حذف شد.", "success");
    }
  };

  const filters: { key: FilterKey; label: string }[] = [
    { key: "ALL", label: "همه" },
    { key: "UNREAD", label: "خوانده‌نشده" },
    { key: "NEW", label: "جدید" },
    { key: "CONTACTED", label: "تماس گرفته شده" },
    { key: "ARCHIVED", label: "آرشیو" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#1C1917]">صندوق درخواست‌های پروژه (Inquiries)</h1>
        <p className="text-sm text-[#57534E] mt-1">
          مشاهده سناریوی انتخاب‌شده توسط کارفرما، تغییر وضعیت پیگیری و علامت‌گذاری پیام‌ها.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              filter === f.key
                ? "bg-[#D95D39] text-white border-[#D95D39]"
                : "bg-white text-[#57534E] border-[#E7E1D8] hover:text-[#1C1917]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#E7E1D8] p-10 text-center text-sm text-[#78716C]">
          درخواستی با این فیلتر یافت نشد.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((inq) => (
            <div
              key={inq.id}
              className={`rounded-3xl border p-5 sm:p-6 transition-colors shadow-sm ${
                inq.isRead
                  ? "bg-white border-[#E7E1D8]"
                  : "bg-[#FFFBF7] border-[#D95D39]/50"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    {!inq.isRead && <Badge variant="indigo">خوانده‌نشده</Badge>}
                    <h2 className="text-base font-extrabold text-[#1C1917]">{inq.name}</h2>
                    <span dir="ltr" className="text-xs font-mono font-bold text-[#0F766E]">
                      {inq.contactInfo}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                    <span>{inq.projectType}</span>
                    <span>•</span>
                    <span>{inq.budget}</span>
                    <span>•</span>
                    <span>{formatPersianDate(inq.createdAt)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={inq.status}
                    onChange={(e) =>
                      void patchInquiry(inq.id, {
                        status: e.target.value as "NEW" | "CONTACTED" | "ARCHIVED",
                        isRead: true,
                      })
                    }
                    className="rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] px-3 py-1.5 text-xs font-semibold text-[#1C1917] outline-none"
                  >
                    <option value="NEW">جدید</option>
                    <option value="CONTACTED">تماس گرفته شده</option>
                    <option value="ARCHIVED">آرشیو</option>
                  </select>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => void patchInquiry(inq.id, { isRead: !inq.isRead })}
                  >
                    {inq.isRead ? <Mail className="h-3.5 w-3.5" /> : <MailOpen className="h-3.5 w-3.5" />}
                    <span>{inq.isRead ? "خوانده‌نشده" : "خوانده شد"}</span>
                  </Button>

                  <Button variant="danger" size="sm" onClick={() => void deleteItem(inq.id)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              <p className="text-sm text-[#292524] leading-7 whitespace-pre-line rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8] p-4">
                {inq.message}
              </p>

              {inq.estimatorData && typeof inq.estimatorData === "object" && !Array.isArray(inq.estimatorData) && (
                <div className="mt-3 rounded-2xl bg-[#F3EFE8] border border-[#E7E1D8] p-3.5 text-xs text-[#1C1917] space-y-1">
                  <div className="font-bold text-[#D95D39]">جزئیات سناریوی انتخاب‌شده:</div>
                  <div>
                    مسیر: {(inq.estimatorData as Record<string, unknown>).platform as string}
                  </div>
                  {Array.isArray((inq.estimatorData as Record<string, unknown>).features) && (
                    <div>
                      موارد انتخابی:{" "}
                      {((inq.estimatorData as Record<string, unknown>).features as string[]).join("، ")}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
