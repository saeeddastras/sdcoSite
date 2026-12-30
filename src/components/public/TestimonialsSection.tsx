"use client";

import * as React from "react";
import {
  Quote,
  MessageSquareQuote,
  PenLine,
  CheckCircle2,
} from "lucide-react";
import type { Testimonial } from "@prisma/client";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

interface ReviewErrors {
  authorName?: string;
  authorRole?: string;
  quote?: string;
  form?: string;
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [errors, setErrors] = React.useState<ReviewErrors>({});

  const [form, setForm] = React.useState({
    authorName: "",
    authorRole: "",
    quote: "",
    website: "",
  });

  const openModal = () => {
    setSubmitted(false);
    setErrors({});
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const nextErrors: ReviewErrors = {};
    if (form.authorName.trim().length < 2) {
      nextErrors.authorName = "لطفاً نام خود را وارد کنید (حداقل ۲ حرف).";
    }
    if (form.authorRole.trim().length < 2) {
      nextErrors.authorRole = "نام کسب‌وکار یا سمت خود را وارد کنید.";
    }
    if (form.quote.trim().length < 10) {
      nextErrors.quote = "متن دیدگاه حداقل ۱۰ کاراکتر باشد.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/testimonials/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorName: form.authorName.trim(),
          authorRole: form.authorRole.trim(),
          quote: form.quote.trim(),
          website: form.website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || "لطفاً اطلاعات فرم را بررسی کنید.";
        setErrors({ form: msg });
        showToast(msg, "error");
        return;
      }

      setSubmitted(true);
      setForm({ authorName: "", authorRole: "", quote: "", website: "" });
      showToast("دیدگاه شما ثبت شد و پس از تایید منتشر می‌شود.", "success");
    } catch {
      const msg = "خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید.";
      setErrors({ form: msg });
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const gridClass =
    testimonials.length === 1
      ? "grid grid-cols-1 max-w-xl gap-6"
      : testimonials.length === 2
      ? "grid grid-cols-1 md:grid-cols-2 gap-6"
      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 py-16 sm:py-20 border-b border-[#E7DDD2] studio-bg-clean"
    >
      <div className="mx-auto max-w-[1380px] px-3 sm:px-5 space-y-10">
        {/* Section Header */}
        <div className="flex items-center gap-3">
          <span className="h-11 w-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
            <MessageSquareQuote className="h-5 w-5" />
          </span>
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111827] leading-[1.35]">
              دیدگاه کارفرمایان
            </h2>
            <p className="text-sm text-[#4B5563] leading-[1.6] text-pretty">
              تجربه همکاری مستقیم صاحبان کسب‌وکار و مدیران محصول
            </p>
          </div>
        </div>

        {/* Testimonials List */}
        {testimonials.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#E7DDD2] p-8 text-center space-y-4">
            <p className="text-sm font-semibold text-[#4B5563]">
              هنوز دیدگاهی منتشر نشده است؛ اولین تجربه همکاری را ثبت کنید.
            </p>
            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D13E24] hover:bg-[#B8321B] text-white font-bold text-sm px-5 py-2.5 min-h-[44px] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
            >
              <PenLine className="h-4 w-4" />
              <span>ثبت اولین دیدگاه</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className={gridClass}>
              {testimonials.map((item) => (
                <figure
                  key={item.id}
                  className="rounded-3xl bg-white border border-[#E7DDD2] p-6 flex flex-col justify-between gap-5"
                >
                  <div className="flex items-start gap-3">
                    <Quote className="h-4 w-4 text-[#E54D32]/70 shrink-0 mt-1.5" />
                    <blockquote className="text-sm text-[#1E293B] leading-[1.8] max-w-[56ch] text-pretty">
                      {item.quote}
                    </blockquote>
                  </div>

                  <figcaption className="flex items-center gap-3 pt-4 border-t border-[#E7DDD2]">
                    {item.avatarUrl ? (
                      <img
                        src={item.avatarUrl}
                        alt={item.authorName}
                        loading="lazy"
                        decoding="async"
                        className="h-10 w-10 rounded-full object-cover border border-[#E7DDD2] shrink-0"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-[#FDF2EE] border border-[#ECCFBC] flex items-center justify-center text-sm font-bold text-[#B43820] shrink-0">
                        {item.authorName.slice(0, 1)}
                      </div>
                    )}
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-sm font-bold text-[#111827] truncate">
                        {item.authorName}
                      </div>
                      <div className="text-xs text-[#4B5563] truncate">
                        {item.authorRole}
                      </div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center gap-2 min-h-[44px] px-3 text-xs sm:text-sm font-bold text-[#4B5563] hover:text-[#D13E24] transition-colors duration-200 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]"
              >
                <PenLine className="h-4 w-4 shrink-0" />
                <span>تجربه همکاری داشته‌اید؟ ثبت دیدگاه</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Review Submission Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="ثبت دیدگاه درباره همکاری"
        maxWidthClass="max-w-lg"
      >
        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-700">
              <CheckCircle2 className="h-7 w-7" />
            </span>
            <h4 className="text-lg font-extrabold text-[#111827]">
              دیدگاه شما با موفقیت ثبت شد
            </h4>
            <p className="text-sm text-[#4B5563] leading-7">
              سپاس از وقت و اعتماد شما؛ نظر شما پس از بررسی در بخش دیدگاه کارفرمایان
              منتشر خواهد شد.
            </p>
            <Button onClick={() => setModalOpen(false)}>بستن پنجره</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {errors.form && (
              <div
                role="alert"
                className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-semibold text-rose-800"
              >
                {errors.form}
              </div>
            )}

            {/* Silent Honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="hidden"
            />

            <div>
              <label
                htmlFor="review-author-name"
                className="block text-sm font-bold text-[#111827] mb-2"
              >
                نام و نام خانوادگی *
              </label>
              <input
                id="review-author-name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                aria-invalid={Boolean(errors.authorName)}
                aria-describedby={errors.authorName ? "review-author-name-error" : undefined}
                value={form.authorName}
                onChange={(e) => {
                  setForm({ ...form, authorName: e.target.value });
                  if (errors.authorName) {
                    setErrors((prev) => ({ ...prev, authorName: undefined }));
                  }
                }}
                placeholder="مثلاً: علی رضایی"
                className={`w-full rounded-xl bg-white border px-4 py-3 min-h-[44px] text-sm text-[#111827] placeholder:text-[#6B7280] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]/30 ${
                  errors.authorName
                    ? "border-rose-500"
                    : "border-[#E7DDD2] focus-visible:border-[#D13E24]"
                }`}
              />
              {errors.authorName && (
                <p
                  id="review-author-name-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-rose-700"
                >
                  {errors.authorName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="review-author-role"
                className="block text-sm font-bold text-[#111827] mb-2"
              >
                نام کسب‌وکار یا سمت شما *
              </label>
              <input
                id="review-author-role"
                type="text"
                required
                minLength={2}
                maxLength={120}
                aria-invalid={Boolean(errors.authorRole)}
                aria-describedby={errors.authorRole ? "review-author-role-error" : undefined}
                value={form.authorRole}
                onChange={(e) => {
                  setForm({ ...form, authorRole: e.target.value });
                  if (errors.authorRole) {
                    setErrors((prev) => ({ ...prev, authorRole: undefined }));
                  }
                }}
                placeholder="مثلاً: مدیر فروشگاه آنلاین یا صاحب کسب‌وکار"
                className={`w-full rounded-xl bg-white border px-4 py-3 min-h-[44px] text-sm text-[#111827] placeholder:text-[#6B7280] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]/30 ${
                  errors.authorRole
                    ? "border-rose-500"
                    : "border-[#E7DDD2] focus-visible:border-[#D13E24]"
                }`}
              />
              {errors.authorRole && (
                <p
                  id="review-author-role-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-rose-700"
                >
                  {errors.authorRole}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="review-quote"
                className="block text-sm font-bold text-[#111827] mb-2"
              >
                تجربه و دیدگاه شما *
              </label>
              <textarea
                id="review-quote"
                rows={4}
                required
                minLength={10}
                maxLength={1000}
                aria-invalid={Boolean(errors.quote)}
                aria-describedby={errors.quote ? "review-quote-error" : undefined}
                value={form.quote}
                onChange={(e) => {
                  setForm({ ...form, quote: e.target.value });
                  if (errors.quote) {
                    setErrors((prev) => ({ ...prev, quote: undefined }));
                  }
                }}
                placeholder="تجربه خودتان از روند همکاری، کیفیت کار و پشتیبانی را بنویسید..."
                className={`w-full rounded-xl bg-white border px-4 py-3 text-sm text-[#111827] placeholder:text-[#6B7280] resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D13E24]/30 ${
                  errors.quote
                    ? "border-rose-500"
                    : "border-[#E7DDD2] focus-visible:border-[#D13E24]"
                }`}
              />
              {errors.quote && (
                <p
                  id="review-quote-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-rose-700"
                >
                  {errors.quote}
                </p>
              )}
            </div>

            <Button type="submit" size="lg" loading={submitting} className="w-full">
              ثبت و ارسال دیدگاه
            </Button>
          </form>
        )}
      </Modal>
    </section>
  );
}
