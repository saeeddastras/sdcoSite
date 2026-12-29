"use client";

import * as React from "react";
import { Plus, Pencil, Trash2, Briefcase, MessageSquareQuote } from "lucide-react";
import type { Experience, Testimonial } from "@prisma/client";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { FileUploader } from "@/components/ui/FileUploader";
import { useToast } from "@/components/ui/Toast";

interface Props {
  initialExperiences: Experience[];
  initialTestimonials: Testimonial[];
}

export function ExperienceTestimonialsManager({
  initialExperiences,
  initialTestimonials,
}: Props) {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = React.useState<"testimonials" | "experience">("testimonials");

  const [experiences, setExperiences] = React.useState<Experience[]>(initialExperiences);
  const [expModalOpen, setExpModalOpen] = React.useState(false);
  const [editingExpId, setEditingExpId] = React.useState<number | null>(null);
  const [expForm, setExpForm] = React.useState({
    role: "",
    company: "",
    period: "",
    description: "",
    techStack: "",
    sortOrder: 0,
  });

  const [testimonials, setTestimonials] = React.useState<Testimonial[]>(initialTestimonials);
  const [testModalOpen, setTestModalOpen] = React.useState(false);
  const [editingTestId, setEditingTestId] = React.useState<number | null>(null);
  const [testForm, setTestForm] = React.useState({
    authorName: "",
    authorRole: "",
    quote: "",
    avatarUrl: "",
    published: true,
  });

  const [saving, setSaving] = React.useState(false);

  const openExpCreate = () => {
    setEditingExpId(null);
    setExpForm({ role: "", company: "", period: "", description: "", techStack: "", sortOrder: 0 });
    setExpModalOpen(true);
  };

  const openExpEdit = (exp: Experience) => {
    setEditingExpId(exp.id);
    setExpForm({
      role: exp.role,
      company: exp.company,
      period: exp.period,
      description: exp.description,
      techStack: exp.techStack || "",
      sortOrder: exp.sortOrder,
    });
    setExpModalOpen(true);
  };

  const saveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingExpId ? `/api/experiences/${editingExpId}` : "/api/experiences";
      const method = editingExpId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(expForm),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "خطا در ذخیره سابقه", "error");
        return;
      }
      const listRes = await fetch("/api/experiences");
      if (listRes.ok) {
        const listJson = await listRes.json();
        setExperiences(listJson.data || []);
      }
      setExpModalOpen(false);
      showToast("سابقه کاری ذخیره شد.", "success");
    } finally {
      setSaving(false);
    }
  };

  const deleteExp = async (id: number) => {
    if (!confirm("این سابقه کاری حذف شود؟")) return;
    const res = await fetch(`/api/experiences/${id}`, { method: "DELETE" });
    if (res.ok) {
      setExperiences((prev) => prev.filter((item) => item.id !== id));
      showToast("سابقه کاری حذف شد.", "success");
    }
  };

  const openTestCreate = () => {
    setEditingTestId(null);
    setTestForm({ authorName: "", authorRole: "", quote: "", avatarUrl: "", published: true });
    setTestModalOpen(true);
  };

  const openTestEdit = (t: Testimonial) => {
    setEditingTestId(t.id);
    setTestForm({
      authorName: t.authorName,
      authorRole: t.authorRole,
      quote: t.quote,
      avatarUrl: t.avatarUrl || "",
      published: t.published,
    });
    setTestModalOpen(true);
  };

  const saveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingTestId ? `/api/testimonials/${editingTestId}` : "/api/testimonials";
      const method = editingTestId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(testForm),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "خطا در ذخیره نظر", "error");
        return;
      }
      const listRes = await fetch("/api/testimonials");
      if (listRes.ok) {
        const listJson = await listRes.json();
        setTestimonials(listJson.data || []);
      }
      setTestModalOpen(false);
      showToast("نظر کارفرما ذخیره شد.", "success");
    } finally {
      setSaving(false);
    }
  };

  const deleteTest = async (id: number) => {
    if (!confirm("این نظر حذف شود؟")) return;
    const res = await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    if (res.ok) {
      setTestimonials((prev) => prev.filter((item) => item.id !== id));
      showToast("نظر حذف شد.", "success");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1C1917]">نظرات کارفرماها و سوابق</h1>
          <p className="text-sm text-[#57534E] mt-1">
            دیدگاه‌های مشتریان و سوابق اجرایی را از اینجا مدیریت کنید.
          </p>
        </div>

        <Button onClick={activeTab === "experience" ? openExpCreate : openTestCreate}>
          <Plus className="h-4 w-4" />
          <span>{activeTab === "experience" ? "افزودن سابقه کاری" : "افزودن نظر کارفرما"}</span>
        </Button>
      </div>

      <div className="inline-flex rounded-xl bg-[#EFE9E0] border border-[#E7E1D8] p-1">
        <button
          type="button"
          onClick={() => setActiveTab("testimonials")}
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg cursor-pointer ${
            activeTab === "testimonials" ? "bg-white text-[#1C1917] shadow-sm" : "text-[#57534E]"
          }`}
        >
          <MessageSquareQuote className="h-4 w-4" />
          <span>نظرات کارفرماها ({testimonials.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("experience")}
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg cursor-pointer ${
            activeTab === "experience" ? "bg-white text-[#1C1917] shadow-sm" : "text-[#57534E]"
          }`}
        >
          <Briefcase className="h-4 w-4" />
          <span>سوابق کاری ({experiences.length})</span>
        </button>
      </div>

      {activeTab === "experience" ? (
        <div className="space-y-3">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl bg-white border border-[#E7E1D8] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <Badge variant="cyan">{exp.period}</Badge>
                  <span className="text-xs text-[#57534E]">{exp.company}</span>
                </div>
                <h2 className="text-base font-extrabold text-[#1C1917]">{exp.role}</h2>
                <p className="text-xs text-[#57534E] mt-1 line-clamp-2">{exp.description}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button variant="secondary" size="sm" onClick={() => openExpEdit(exp)}>
                  <Pencil className="h-3.5 w-3.5" />
                  <span>ویرایش</span>
                </Button>
                <Button variant="danger" size="sm" onClick={() => void deleteExp(exp.id)}>
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>حذف</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl bg-white border border-[#E7E1D8] p-5 flex flex-col justify-between gap-4 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div>
                    <div className="font-extrabold text-[#1C1917] text-sm">{t.authorName}</div>
                    <div className="text-xs text-[#57534E]">{t.authorRole}</div>
                  </div>
                  <Badge variant={t.published ? "emerald" : "default"}>
                    {t.published ? "منتشرشده" : "مخفی"}
                  </Badge>
                </div>
                <p className="text-xs text-[#44403C] leading-6">«{t.quote}»</p>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-[#E7E1D8]">
                <Button variant="secondary" size="sm" onClick={() => openTestEdit(t)}>
                  <Pencil className="h-3.5 w-3.5" />
                  <span>ویرایش</span>
                </Button>
                <Button variant="danger" size="sm" onClick={() => void deleteTest(t.id)}>
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>حذف</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={expModalOpen}
        onClose={() => setExpModalOpen(false)}
        title={editingExpId ? "ویرایش سابقه کاری" : "افزودن سابقه کاری"}
      >
        <form onSubmit={saveExperience} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">سمت / نقش *</label>
            <input
              type="text"
              required
              value={expForm.role}
              onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
              className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">شرکت / سازمان *</label>
              <input
                type="text"
                required
                value={expForm.company}
                onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">بازه زمانی *</label>
              <input
                type="text"
                required
                placeholder="۱۴۰۲ تا اکنون"
                value={expForm.period}
                onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">شرح دستاوردها *</label>
            <textarea
              rows={3}
              required
              value={expForm.description}
              onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
              className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">تکنولوژی‌ها (اختیاری)</label>
              <input
                type="text"
                dir="ltr"
                value={expForm.techStack}
                onChange={(e) => setExpForm({ ...expForm, techStack: e.target.value })}
                placeholder="Flutter, Kotlin, SQLite"
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] text-left outline-none focus:border-[#D95D39]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">ترتیب نمایش</label>
              <input
                type="number"
                min={0}
                value={expForm.sortOrder}
                onChange={(e) => setExpForm({ ...expForm, sortOrder: Number(e.target.value) })}
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2.5 pt-3 border-t border-[#E7E1D8]">
            <Button type="button" variant="secondary" onClick={() => setExpModalOpen(false)}>
              انصراف
            </Button>
            <Button type="submit" loading={saving}>
              ذخیره
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={testModalOpen}
        onClose={() => setTestModalOpen(false)}
        title={editingTestId ? "ویرایش نظر کارفرما" : "افزودن نظر کارفرما"}
      >
        <form onSubmit={saveTestimonial} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">نام کارفرما *</label>
              <input
                type="text"
                required
                value={testForm.authorName}
                onChange={(e) => setTestForm({ ...testForm, authorName: e.target.value })}
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">سمت و شرکت *</label>
              <input
                type="text"
                required
                value={testForm.authorRole}
                onChange={(e) => setTestForm({ ...testForm, authorRole: e.target.value })}
                placeholder="مدیر محصول در ..."
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">متن دیدگاه *</label>
            <textarea
              rows={4}
              required
              value={testForm.quote}
              onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })}
              className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
            />
          </div>
          <FileUploader
            label="تصویر آواتار (اختیاری)"
            value={testForm.avatarUrl}
            onChange={(url) => setTestForm({ ...testForm, avatarUrl: url })}
          />
          <label className="inline-flex items-center gap-2 text-sm text-[#1C1917] cursor-pointer">
            <input
              type="checkbox"
              checked={testForm.published}
              onChange={(e) => setTestForm({ ...testForm, published: e.target.checked })}
              className="h-4 w-4 accent-emerald-600"
            />
            <span>نمایش در سایت</span>
          </label>
          <div className="flex justify-end gap-2.5 pt-3 border-t border-[#E7E1D8]">
            <Button type="button" variant="secondary" onClick={() => setTestModalOpen(false)}>
              انصراف
            </Button>
            <Button type="submit" loading={saving}>
              ذخیره
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
