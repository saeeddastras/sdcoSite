"use client";

import * as React from "react";
import { Plus, Pencil, Trash2, HelpCircle } from "lucide-react";
import type { FaqItem } from "@prisma/client";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";

export function FaqManager({ initialFaqs }: { initialFaqs: FaqItem[] }) {
  const { showToast } = useToast();
  const [faqs, setFaqs] = React.useState<FaqItem[]>(initialFaqs);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<number | null>(null);
  const [form, setForm] = React.useState({
    question: "",
    answer: "",
    published: true,
    sortOrder: 0,
  });
  const [saving, setSaving] = React.useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm({ question: "", answer: "", published: true, sortOrder: faqs.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (faq: FaqItem) => {
    setEditingId(faq.id);
    setForm({
      question: faq.question,
      answer: faq.answer,
      published: faq.published,
      sortOrder: faq.sortOrder,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId ? `/api/faq/${editingId}` : "/api/faq";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "خطا در ذخیره سوال", "error");
        return;
      }
      const listRes = await fetch("/api/faq");
      if (listRes.ok) {
        const listJson = await listRes.json();
        setFaqs(listJson.data || []);
      }
      setModalOpen(false);
      showToast("سوال متداول ذخیره شد.", "success");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("این سوال حذف شود؟")) return;
    const res = await fetch(`/api/faq/${id}`, { method: "DELETE" });
    if (res.ok) {
      setFaqs((prev) => prev.filter((f) => f.id !== id));
      showToast("سوال حذف شد.", "success");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1C1917]">مدیریت سوالات متداول (FAQ)</h1>
          <p className="text-sm text-[#57534E] mt-1">
            سوالات و پاسخ‌های بخش اطمینان‌بخشی صفحه اصلی را به‌راحتی ویرایش کنید.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          <span>افزودن سوال جدید</span>
        </Button>
      </div>

      <div className="space-y-3">
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="rounded-2xl bg-white border border-[#E7E1D8] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <HelpCircle className="h-4 w-4 text-[#D95D39]" />
                <Badge variant={faq.published ? "emerald" : "default"}>
                  {faq.published ? "نمایش در سایت" : "مخفی"}
                </Badge>
              </div>
              <h2 className="text-sm sm:text-base font-extrabold text-[#1C1917]">{faq.question}</h2>
              <p className="text-xs text-[#57534E] mt-1 line-clamp-2">{faq.answer}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button variant="secondary" size="sm" onClick={() => openEdit(faq)}>
                <Pencil className="h-3.5 w-3.5" />
                <span>ویرایش</span>
              </Button>
              <Button variant="danger" size="sm" onClick={() => void handleDelete(faq.id)}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "ویرایش سوال متداول" : "افزودن سوال متداول"}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">متن سوال *</label>
            <input
              type="text"
              required
              value={form.question}
              onChange={(e) => setForm({ ...form, question: e.target.value })}
              className="w-full rounded-xl bg-white border border-[#E7E1D8] focus:border-[#D95D39] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">پاسخ *</label>
            <textarea
              rows={4}
              required
              value={form.answer}
              onChange={(e) => setForm({ ...form, answer: e.target.value })}
              className="w-full rounded-xl bg-white border border-[#E7E1D8] focus:border-[#D95D39] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none"
            />
          </div>
          <div className="flex items-center gap-6">
            <label className="inline-flex items-center gap-2 text-sm text-[#1C1917] cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
                className="h-4 w-4 accent-[#D95D39]"
              />
              <span>نمایش در سایت</span>
            </label>
            <div className="flex items-center gap-2">
              <label className="text-xs text-[#57534E]">ترتیب:</label>
              <input
                type="number"
                min={0}
                value={form.sortOrder}
                onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
                className="w-20 rounded-lg bg-white border border-[#E7E1D8] px-2.5 py-1 text-sm text-[#1C1917]"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2.5 pt-3 border-t border-[#E7E1D8]">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
              انصراف
            </Button>
            <Button type="submit" loading={saving}>
              ذخیره سوال
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
