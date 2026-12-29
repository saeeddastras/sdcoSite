"use client";

import * as React from "react";
import { Plus, Pencil, Trash2, Flame, ImagePlus, Eye, Edit3 } from "lucide-react";
import type { Post } from "@prisma/client";
import { formatPersianDate } from "@/lib/format";
import { slugifyEnglish } from "@/lib/validators";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { FileUploader } from "@/components/ui/FileUploader";
import { MarkdownRenderer } from "@/components/public/MarkdownRenderer";
import { useToast } from "@/components/ui/Toast";

interface PostsManagerProps {
  initialPosts: Post[];
}

interface PostFormState {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  seoTitle: string;
  seoDescription: string;
  isPopular: boolean;
  published: boolean;
}

const EMPTY_POST: PostFormState = {
  title: "",
  slug: "",
  excerpt: "",
  content: "## عنوان بخش\n\nمتن مقاله را با Markdown بنویسید...\n\n```dart\nvoid main() {\n  print('Hello Flutter');\n}\n```",
  coverImage: "",
  seoTitle: "",
  seoDescription: "",
  isPopular: false,
  published: false,
};

export function PostsManager({ initialPosts }: PostsManagerProps) {
  const { showToast } = useToast();
  const [posts, setPosts] = React.useState<Post[]>(initialPosts);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<number | null>(null);
  const [form, setForm] = React.useState<PostFormState>(EMPTY_POST);
  const [editorTab, setEditorTab] = React.useState<"write" | "preview">("write");
  const [saving, setSaving] = React.useState(false);
  const [uploadingInline, setUploadingInline] = React.useState(false);
  const inlineFileRef = React.useRef<HTMLInputElement | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_POST);
    setEditorTab("write");
    setModalOpen(true);
  };

  const openEdit = (post: Post) => {
    setEditingId(post.id);
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      coverImage: post.coverImage || "",
      seoTitle: post.seoTitle || "",
      seoDescription: post.seoDescription || "",
      isPopular: post.isPopular,
      published: post.published,
    });
    setEditorTab("write");
    setModalOpen(true);
  };

  const refreshPosts = async () => {
    const res = await fetch("/api/posts");
    if (res.ok) {
      const json = await res.json();
      setPosts(json.data || []);
    }
  };

  const handleInlineImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadingInline(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "خطا در آپلود تصویر", "error");
        return;
      }
      const mdSnippet = `\n![توضیح تصویر](${data.url})\n`;
      setForm((prev) => ({ ...prev, content: prev.content + mdSnippet }));
      if (navigator.clipboard) {
        navigator.clipboard.writeText(mdSnippet.trim()).catch(() => undefined);
      }
      showToast("تصویر آپلود شد و کد Markdown آن به متن اضافه شد.", "success");
    } catch {
      showToast("خطا در آپلود تصویر", "error");
    } finally {
      setUploadingInline(false);
      if (inlineFileRef.current) inlineFileRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId ? `/api/posts/${editingId}` : "/api/posts";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();

      if (!res.ok) {
        showToast(json.error || "خطا در ذخیره مقاله", "error");
        return;
      }

      await refreshPosts();
      setModalOpen(false);
      showToast(editingId ? "مقاله ویرایش شد." : "مقاله جدید ذخیره شد.", "success");
    } catch {
      showToast("خطا در ارتباط با سرور", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("آیا از حذف این مقاله اطمینان دارید؟")) return;
    try {
      const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
      if (!res.ok) {
        showToast("خطا در حذف مقاله", "error");
        return;
      }
      setPosts((prev) => prev.filter((p) => p.id !== id));
      showToast("مقاله حذف شد.", "success");
    } catch {
      showToast("خطا در ارتباط با سرور", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1C1917]">مدیریت وبلاگ و سئو (CMS)</h1>
          <p className="text-sm text-[#57534E] mt-1">
            انتشار مقالات تخصصی با ویرایشگر Markdown، پیش‌نمایش زنده و تنظیمات سئو.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          <span>نوشتن مقاله جدید</span>
        </Button>
      </div>

      <div className="space-y-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="rounded-2xl bg-white border border-[#E7E1D8] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <Badge variant={post.published ? "emerald" : "default"}>
                  {post.published ? "منتشرشده" : "پیش‌نویس"}
                </Badge>
                {post.isPopular && (
                  <Badge variant="amber">
                    <Flame className="h-3 w-3" />
                    مقاله محبوب
                  </Badge>
                )}
                <span className="text-xs text-[#78716C]">
                  {formatPersianDate(post.publishedAt || post.updatedAt)}
                </span>
              </div>
              <h2 className="text-base font-extrabold text-[#1C1917] truncate">{post.title}</h2>
              <div dir="ltr" className="text-xs font-mono text-[#78716C] mt-1 text-left">
                /blog/{post.slug}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button variant="secondary" size="sm" onClick={() => openEdit(post)}>
                <Pencil className="h-3.5 w-3.5" />
                <span>ویرایش</span>
              </Button>
              <Button variant="danger" size="sm" onClick={() => handleDelete(post.id)}>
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
        title={editingId ? "ویرایش مقاله" : "نوشتن مقاله جدید"}
        maxWidthClass="max-w-4xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">عنوان مقاله *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1C1917] mb-1.5">اسلاگ انگلیسی *</label>
              <input
                type="text"
                dir="ltr"
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: slugifyEnglish(e.target.value) })}
                placeholder="flutter-offline-guide"
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] text-left outline-none focus:border-[#D95D39]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1C1917] mb-1.5">خلاصه مقاله (Excerpt) *</label>
            <textarea
              rows={2}
              required
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
            />
          </div>

          <FileUploader
            label="تصویر کاور مقاله"
            value={form.coverImage}
            onChange={(url) => setForm({ ...form, coverImage: url })}
            hint="تصویر شاخص برای کارت وبلاگ و OpenGraph"
          />

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-xl bg-[#EFE9E0] border border-[#E7E1D8] p-0.5">
                <button
                  type="button"
                  onClick={() => setEditorTab("write")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer ${
                    editorTab === "write" ? "bg-white text-[#1C1917] shadow-sm" : "text-[#57534E]"
                  }`}
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>نوشتن (Markdown)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditorTab("preview")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer ${
                    editorTab === "preview" ? "bg-white text-[#1C1917] shadow-sm" : "text-[#57534E]"
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>پیش‌نمایش زنده</span>
                </button>
              </div>

              <div>
                <input
                  ref={inlineFileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => void handleInlineImageUpload(e.target.files?.[0])}
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  loading={uploadingInline}
                  onClick={() => inlineFileRef.current?.click()}
                >
                  <ImagePlus className="h-3.5 w-3.5" />
                  <span>آپلود و درج تصویر در متن</span>
                </Button>
              </div>
            </div>

            {editorTab === "write" ? (
              <textarea
                rows={12}
                required
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="w-full rounded-xl bg-white border border-[#E7E1D8] p-4 text-sm text-[#1C1917] leading-7 font-sans outline-none focus:border-[#D95D39]"
              />
            ) : (
              <div className="min-h-[280px] rounded-xl bg-white border border-[#E7E1D8] p-5">
                <MarkdownRenderer content={form.content} />
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#F3EFE8] border border-[#E7E1D8] p-4 space-y-3">
            <div className="text-xs font-extrabold text-[#D95D39]">تنظیمات سئو (Meta Tags)</div>
            <div>
              <label className="block text-xs text-[#57534E] mb-1">عنوان سئو (SEO Title)</label>
              <input
                type="text"
                value={form.seoTitle}
                onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                placeholder="در صورت خالی بودن از عنوان اصلی استفاده می‌شود"
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3 py-2 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#57534E] mb-1">توضیحات سئو (SEO Description)</label>
              <textarea
                rows={2}
                value={form.seoDescription}
                onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                placeholder="در صورت خالی بودن از خلاصه مقاله استفاده می‌شود"
                className="w-full rounded-xl bg-white border border-[#E7E1D8] px-3 py-2 text-sm text-[#1C1917] outline-none focus:border-[#D95D39]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex items-center gap-2 text-sm text-[#1C1917] cursor-pointer">
              <input
                type="checkbox"
                checked={form.isPopular}
                onChange={(e) => setForm({ ...form, isPopular: e.target.checked })}
                className="h-4 w-4 accent-[#D95D39]"
              />
              <span>پین در «محبوب‌ترین مطالب» صفحه اصلی</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-[#1C1917] cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
                className="h-4 w-4 accent-emerald-600"
              />
              <span>انتشار عمومی (Published)</span>
            </label>
          </div>

          <div className="flex justify-end gap-2.5 pt-4 border-t border-[#E7E1D8]">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
              انصراف
            </Button>
            <Button type="submit" loading={saving}>
              {editingId ? "ذخیره تغییرات" : "ذخیره مقاله"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
