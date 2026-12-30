"use client";

import * as React from "react";
import { Send, Phone, MessageCircle, CheckCircle2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import {
  ORDER_STAGES,
  ORDER_PRODUCTS,
  type OrderStageId,
} from "@/lib/scenarios";

export interface QuickContactLinks {
  telegramUrl?: string | null;
  whatsappUrl?: string | null;
  phone?: string | null;
}

export interface OpenOrderOptions {
  stageId?: OrderStageId;
  product?: string;
  note?: string;
}

export interface OrderPreset extends OpenOrderOptions {
  seq: number;
}

interface QuickOrderContextValue {
  openOrderModal: (options?: OpenOrderOptions) => void;
  preset: OrderPreset | null;
}

const QuickOrderContext = React.createContext<QuickOrderContextValue>({
  openOrderModal: () => {},
  preset: null,
});

export function useQuickOrder() {
  return React.useContext(QuickOrderContext);
}

const DRAFT_KEY = "quick_order_draft_v1";

interface FormErrors {
  name?: string;
  contactInfo?: string;
  message?: string;
  form?: string;
}

export function QuickOrderProvider({
  links,
  children,
}: {
  links: QuickContactLinks;
  children: React.ReactNode;
}) {
  const { showToast } = useToast();
  const [open, setOpen] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [preset, setPreset] = React.useState<OrderPreset | null>(null);

  const [form, setForm] = React.useState<{
    name: string;
    contactInfo: string;
    stageId: OrderStageId;
    product: string;
    message: string;
    website: string;
  }>({
    name: "",
    contactInfo: "",
    stageId: ORDER_STAGES[0].id,
    product: ORDER_PRODUCTS[0],
    message: "",
    website: "",
  });

  React.useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as Partial<typeof form>;
      setForm((prev) => ({
        ...prev,
        name: typeof saved.name === "string" ? saved.name : prev.name,
        contactInfo:
          typeof saved.contactInfo === "string" ? saved.contactInfo : prev.contactInfo,
        stageId:
          typeof saved.stageId === "string" &&
          ORDER_STAGES.some((s) => s.id === saved.stageId)
            ? (saved.stageId as OrderStageId)
            : prev.stageId,
        product:
          typeof saved.product === "string" &&
          (ORDER_PRODUCTS as readonly string[]).includes(saved.product)
            ? saved.product
            : prev.product,
        message: typeof saved.message === "string" ? saved.message : prev.message,
      }));
    } catch {
      // Ignore storage errors
    }
  }, []);

  React.useEffect(() => {
    if (done) return;
    try {
      const hasData = Boolean(form.name || form.contactInfo || form.message);
      if (hasData) {
        window.sessionStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({
            name: form.name,
            contactInfo: form.contactInfo,
            stageId: form.stageId,
            product: form.product,
            message: form.message,
          })
        );
      }
    } catch {
      // Ignore storage errors
    }
  }, [form, done]);

  const openOrderModal = React.useCallback((opts?: OpenOrderOptions) => {
    const orderSection = document.getElementById("order-experience");
    if (orderSection) {
      setPreset((prev) => ({
        stageId: opts?.stageId,
        product: opts?.product,
        note: opts?.note,
        seq: (prev?.seq ?? 0) + 1,
      }));
      orderSection.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    setDone(false);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      stageId: opts?.stageId ?? prev.stageId,
      product: opts?.product ?? prev.product,
      message: opts?.note !== undefined ? opts.note : prev.message,
    }));
    setOpen(true);
  }, []);

  const validTelegram = links.telegramUrl || null;
  const validWhatsapp = links.whatsappUrl || null;
  const validPhone = links.phone || null;

  const fallbackChannelText = React.useMemo(() => {
    const channels: string[] = [];
    if (validTelegram) channels.push("تلگرام");
    if (validWhatsapp) channels.push("واتساپ");
    if (validPhone) channels.push("تماس تلفنی");
    return channels.length > 0
      ? `لطفاً از طریق ${channels.join(" یا ")} پیام دهید.`
      : "لطفاً چند لحظه بعد دوباره تلاش کنید.";
  }, [validTelegram, validWhatsapp, validPhone]);

  const validateClient = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const trimmedContact = form.contactInfo.trim();
    const trimmedMsg = form.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = "لطفاً نام خود را وارد کنید (حداقل ۲ حرف).";
    } else if (trimmedName.length > 120) {
      nextErrors.name = "نام نباید بیشتر از ۱۲۰ کاراکتر باشد.";
    }

    if (trimmedContact.length < 3) {
      nextErrors.contactInfo = "شماره تماس، آیدی تلگرام یا ایمیل معتبر وارد کنید.";
    } else if (trimmedContact.length > 160) {
      nextErrors.contactInfo = "اطلاعات تماس نباید بیشتر از ۱۶۰ کاراکتر باشد.";
    }

    if (trimmedMsg.length > 3500) {
      nextErrors.message = "متن توضیحات بیش از حد طولانی است.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    if (!validateClient()) return;

    setSubmitting(true);
    const activeStage =
      ORDER_STAGES.find((s) => s.id === form.stageId) ?? ORDER_STAGES[0];
    const trimmedNote = form.message.trim();
    const composedMessage = `[موقعیت: ${activeStage.title} | نیاز: ${form.product}]${
      trimmedNote ? ` — توضیحات: ${trimmedNote}` : ""
    }`;

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          contactInfo: form.contactInfo.trim(),
          projectType: form.product,
          budget: activeStage.shortLabel,
          message: composedMessage,
          website: form.website,
          estimatorData: {
            platform: activeStage.title,
            features: [form.product],
            estimatedPrice: "توافق در جلسه مشاوره رایگان",
            estimatedTime: "متناسب با فازبندی پروژه",
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || "لطفاً اطلاعات فرم را بررسی کنید و دوباره ارسال نمایید.";
        setErrors({ form: msg });
        showToast(msg, "error");
        return;
      }
      setDone(true);
      setForm({
        name: "",
        contactInfo: "",
        stageId: ORDER_STAGES[0].id,
        product: ORDER_PRODUCTS[0],
        message: "",
        website: "",
      });
      try {
        window.sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore storage errors
      }
      showToast("پیام شما رسید! خیلی زود برای یک گفتگوی دوستانه تماس می‌گیرم.", "success");
    } catch {
      const msg = `خطا در ارتباط با سرور. ${fallbackChannelText}`;
      setErrors({ form: msg });
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <QuickOrderContext.Provider value={{ openOrderModal, preset }}>
      {children}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="ثبت سفارش و مشاوره پروژه"
        maxWidthClass="max-w-xl"
      >
        {done ? (
          <div className="py-6 text-center space-y-4">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-700">
              <CheckCircle2 className="h-7 w-7" />
            </span>
            <h4 className="text-lg font-extrabold text-[#1C1917]">
              درخواست شما با موفقیت ثبت شد
            </h4>
            <p className="text-base text-[#57534E] leading-7">
              تا چند ساعت آینده برای هماهنگی مشاوره رایگان پیام می‌دهم یا تماس می‌گیرم.
            </p>
            <Button onClick={() => setOpen(false)}>بستن پنجره</Button>
          </div>
        ) : (
          <div className="space-y-6">
            {(validTelegram || validWhatsapp || validPhone) && (
              <div className="pb-5 border-b border-[#E7DDD2] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#57534E]">
                  ترجیح می‌دهید مستقیم پیام بدهید؟
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {validTelegram && (
                    <a
                      href={validTelegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#E7DDD2] hover:border-[#B84321]/50 px-3 py-2 min-h-[44px] text-xs font-bold text-[#1C1917] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                    >
                      <Send className="h-3.5 w-3.5 text-[#B84321]" />
                      <span>تلگرام</span>
                    </a>
                  )}
                  {validWhatsapp && (
                    <a
                      href={validWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#E7DDD2] hover:border-emerald-500/60 px-3 py-2 min-h-[44px] text-xs font-bold text-[#1C1917] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
                      <span>واتساپ</span>
                    </a>
                  )}
                  {validPhone && (
                    <a
                      href={`tel:${validPhone}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#E7DDD2] hover:border-[#0F766E]/60 px-3 py-2 min-h-[44px] text-xs font-bold text-[#1C1917] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#0F766E]" />
                      <span>تماس</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {errors.form && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-semibold text-rose-800"
                >
                  {errors.form}
                </div>
              )}

              <div>
                <label
                  htmlFor="qo-scenario"
                  className="block text-sm font-bold text-[#1C1917] mb-2"
                >
                  الان در چه موقعیتی هستید؟
                </label>
                <select
                  id="qo-scenario"
                  value={form.stageId}
                  onChange={(e) =>
                    setForm({ ...form, stageId: e.target.value as OrderStageId })
                  }
                  className="w-full rounded-xl bg-white border border-[#E7DDD2] focus-visible:border-[#B84321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 px-4 py-3 min-h-[44px] text-sm text-[#1C1917] transition-colors duration-200"
                >
                  {ORDER_STAGES.map((opt) => (
                    <option
                      key={opt.id}
                      value={opt.id}
                      className="bg-white text-[#1C1917]"
                    >
                      {opt.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="qo-platform"
                  className="block text-sm font-bold text-[#1C1917] mb-2"
                >
                  چه محصولی مدنظرتان است؟
                </label>
                <select
                  id="qo-platform"
                  value={form.product}
                  onChange={(e) => setForm({ ...form, product: e.target.value })}
                  className="w-full rounded-xl bg-white border border-[#E7DDD2] focus-visible:border-[#B84321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 px-4 py-3 min-h-[44px] text-sm text-[#1C1917] transition-colors duration-200"
                >
                  {ORDER_PRODUCTS.map((opt) => (
                    <option
                      key={opt}
                      value={opt}
                      className="bg-white text-[#1C1917]"
                    >
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="qo-name"
                    className="block text-sm font-bold text-[#1C1917] mb-2"
                  >
                    نام شما *
                  </label>
                  <input
                    id="qo-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "qo-name-error" : undefined}
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="نام و نام خانوادگی"
                    className={`w-full rounded-xl bg-white border px-4 py-3 min-h-[44px] text-sm text-[#1C1917] placeholder:text-[#78716C] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 ${
                      errors.name
                        ? "border-rose-500 focus-visible:border-rose-500"
                        : "border-[#E7DDD2] focus-visible:border-[#B84321]"
                    }`}
                  />
                  {errors.name && (
                    <p id="qo-name-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="qo-contact"
                    className="block text-sm font-bold text-[#1C1917] mb-2"
                  >
                    شماره تماس یا تلگرام *
                  </label>
                  <input
                    id="qo-contact"
                    type="text"
                    required
                    minLength={3}
                    maxLength={160}
                    autoComplete="tel"
                    dir="ltr"
                    aria-invalid={Boolean(errors.contactInfo)}
                    aria-describedby={errors.contactInfo ? "qo-contact-error" : undefined}
                    value={form.contactInfo}
                    onChange={(e) => {
                      setForm({ ...form, contactInfo: e.target.value });
                      if (errors.contactInfo) {
                        setErrors((prev) => ({ ...prev, contactInfo: undefined }));
                      }
                    }}
                    placeholder="0912... / @id"
                    className={`w-full rounded-xl bg-white border px-4 py-3 min-h-[44px] text-sm text-[#1C1917] placeholder:text-[#78716C] text-left tabular-nums transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 ${
                      errors.contactInfo
                        ? "border-rose-500 focus-visible:border-rose-500"
                        : "border-[#E7DDD2] focus-visible:border-[#B84321]"
                    }`}
                  />
                  {errors.contactInfo && (
                    <p id="qo-contact-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                      {errors.contactInfo}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="qo-message"
                  className="block text-sm font-bold text-[#1C1917] mb-2"
                >
                  توضیح کوتاه درباره پروژه (اختیاری)
                </label>
                <textarea
                  id="qo-message"
                  rows={3}
                  maxLength={3500}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "qo-message-error" : undefined}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="مثلاً: یک اپلیکیشن سفارش آنلاین می‌خواهم..."
                  className="w-full rounded-xl bg-white border border-[#E7DDD2] focus-visible:border-[#B84321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#78716C] resize-none transition-colors duration-200"
                />
                {errors.message && (
                  <p id="qo-message-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" loading={submitting} className="w-full">
                ارسال و هماهنگی مشاوره رایگان
              </Button>
            </form>
          </div>
        )}
      </Modal>
    </QuickOrderContext.Provider>
  );
}
