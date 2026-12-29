"use client";

import * as React from "react";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import type { Project } from "@prisma/client";
import { parseGalleryImages } from "@/lib/format";
import { slugifyEnglish } from "@/lib/validators";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { FileUploader } from "@/components/ui/FileUploader";
import { useToast } from "@/components/ui/Toast";

interface ProjectsManagerProps {
  initialProjects: Project[];
}

interface ProjectFormState {
  title: string;
  slug: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  techStack: string;
  coverImage: string;
  galleryImages: string[];
  demoUrl: string;
  storeUrl: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

const EMPTY_FORM: ProjectFormState = {
  title: "",
  slug: "",
  summary: "",
  challenge: "",
  solution: "",
  result: "",
  techStack: "Flutter, Dart, Clean Architecture, SQLite",
  coverImage: "",
  galleryImages: [],
  demoUrl: "",
  storeUrl: "",
  featured: true,
  published: true,
  sortOrder: 0,
};

export function ProjectsManager({ initialProjects }: ProjectsManagerProps) {
  const { showToast } = useToast();
  const [projects, setProjects] = React.useState<Project[]>(initialProjects);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<number | null>(null);
  const [form, setForm] = React.useState<ProjectFormState>(EMPTY_FORM);
  const [saving, setSaving] = React.useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      summary: p.summary,
      challenge: p.challenge,
      solution: p.solution,
      result: p.result,
      techStack: p.techStack,
      coverImage: p.coverImage || "",
      galleryImages: parseGalleryImages(p.galleryImages),
      demoUrl: p.demoUrl || "",
      storeUrl: p.storeUrl || "",
      featured: p.featured,
      published: p.published,
      sortOrder: p.sortOrder,
    });
    setModalOpen(true);
  };

  const refreshList = async () => {
    const res = await fetch("/api/projects");
    if (res.ok) {
      const json = await res.json();
      setProjects(json.data || []);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();

      if (!res.ok) {
        showToast(json.error || "خطا در ذخیره پروژه", "error");
        return;
      }

      await refreshList();
      setModalOpen(false);
      showToast(editingId ? "پروژه ویرایش شد." : "پروژه جدید ثبت شد.", "success");
    } catch {
      showToast("خطا در ارتباط با سرور", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("آیا از حذف این نمونه‌کار اطمینان دارید؟")) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (!res.ok) {
        showToast("خطا در حذف پروژه", "error");
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== id));
      showToast("پروژه حذف شد.", "success");
    } catch {
      showToast("خطا در ارتباط با سرور", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1C1917]">مدیریت نمونه‌کارها (Case Studies)</h1>
          <p className="text-sm text-[#57534E] mt-1">
            پروژه‌های موبایل و وب را با تصویر کاور، گالری و نتیجه واقعی مدیریت کنید.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          <span>افزودن نمونه‌کار جدید</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl bg-white border border-[#E7E1D8] p-5 flex flex-col justify-between gap-4 shadow-sm"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <h2 className="text-base font-extrabold text-[#1C1917] leading-snug">{p.title}</h2>
                <div className="flex items-center gap-1.5 shrink-0">
                  {p.featured && (
                    <Badge variant="amber">
                      <Star className="h-3 w-3" />
                      ویژه
                    </Badge>
                  )}
                  <Badge variant={p.published ? "emerald" : "default"}>
                    {p.published ? "منتشرشده" : "پیش‌نویس"}
                  </Badge>
                </div>
              </div>
              <p className="text-xs text-[#57534E] line-clamp-2 mb-3">{p.summary}</p>
              <div dir="ltr" className="text-[11px] font-mono text-[#78716C] text-left">
                /portfolio/{p.slug}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E7E1D8]">
              <Button variant="secondary" size="sm" onClick={() => openEdit(p)}>
                <Pencil className="h-3.5 w-3.5" />
                <span>ویرایش</span>
              </Button>
              <Button variant="danger" size="sm" onClick={() => handleDelete(p.id)}>
                <Trash2 className="h-3.5 w-3.5" />
                <span>حذف</span>
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "ویرایش نمونه‌کار" : "افزودن نمونه‌کار جدید"}
        maxWidthClass="max-w-3xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">عنوان پروژه *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">
                اسلاگ انگلیسی (URL) *
              </label>
              <input
                type="text"
                dir="ltr"
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: slugifyEnglish(e.target.value) })}
                placeholder="enterprise-sfa-app"
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] text-left outline-none focus:border-[#D95D39]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">خلاصه پروژه *</label>
            <textarea
              rows={2}
              required
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">چالش (Challenge) *</label>
              <textarea
                rows={3}
                required
                value={form.challenge}
                onChange={(e) => setForm({ ...form, challenge: e.target.value })}
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">راه‌حل فنی (Solution) *</label>
              <textarea
                rows={3}
                required
                value={form.solution}
                onChange={(e) => setForm({ ...form, solution: e.target.value })}
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">
              نتیجه عددی / تجاری (Result) *
            </label>
            <textarea
              rows={2}
              required
              value={form.result}
              onChange={(e) => setForm({ ...form, result: e.target.value })}
              className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">
              تکنولوژی‌ها (جداشده با ویرگول انگلیسی) *
            </label>
            <input
              type="text"
              dir="ltr"
              required
              value={form.techStack}
              onChange={(e) => setForm({ ...form, techStack: e.target.value })}
              className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] text-left outline-none focus:border-[#D95D39]"
            />
          </div>

          <FileUploader
            label="تصویر کاور پروژه"
            value={form.coverImage}
            onChange={(url) => setForm({ ...form, coverImage: url })}
            hint="فرمت‌های JPG / PNG / WebP حداکثر ۵ مگابایت"
          />

          <FileUploader
            label="گالری اسکرین‌شات‌های اپلیکیشن"
            multiple
            values={form.galleryImages}
            onChangeMultiple={(urls) => setForm({ ...form, galleryImages: urls })}
            hint="می‌توانید چند تصویر هم‌زمان انتخاب کنید"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">لینک مارکت / گیت‌هاب</label>
              <input
                type="url"
                dir="ltr"
                value={form.storeUrl}
                onChange={(e) => setForm({ ...form, storeUrl: e.target.value })}
                placeholder="https://..."
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] text-left outline-none focus:border-[#D95D39]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">لینک دمو (اختیاری)</label>
              <input
                type="url"
                dir="ltr"
                value={form.demoUrl}
                onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
                placeholder="https://..."
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] text-left outline-none focus:border-[#D95D39]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">ترتیب نمایش</label>
              <input
                type="number"
                min={0}
                value={form.sortOrder}
                onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-2">
            <label className="inline-flex items-center gap-2 text-sm text-[#1C1917] cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="h-4 w-4 accent-[#D95D39]"
              />
              <span>نمایش در صفحه اصلی (Featured)</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-[#1C1917] cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
                className="h-4 w-4 accent-emerald-600"
              />
              <span>منتشرشده</span>
            </label>
          </div>

          <div className="flex justify-end gap-2.5 pt-4 border-t border-[#E7E1D8]">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
              انصراف
            </Button>
            <Button type="submit" loading={saving}>
              {editingId ? "ذخیره تغییرات" : "ثبت پروژه"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
