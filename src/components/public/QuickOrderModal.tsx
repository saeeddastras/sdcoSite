"use client";

import * as React from "react";
import { Send, Phone, MessageCircle, CheckCircle2, ArrowLeft } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { PROJECT_SCENARIOS, PLATFORM_OPTIONS } from "@/lib/scenarios";

export interface QuickContactLinks {
  telegramUrl?: string | null;
  whatsappUrl?: string | null;
  phone?: string | null;
}

export interface OpenOrderOptions {
  scenario?: string;
  platform?: string;
  note?: string;
}

interface QuickOrderContextValue {
  openOrderModal: (
    scenarioOrOptions?: string | OpenOrderOptions,
    defaultNote?: string
  ) => void;
}

const QuickOrderContext = React.createContext<QuickOrderContextValue>({
  openOrderModal: () => {},
});

export function useQuickOrder() {
  return React.useContext(QuickOrderContext);
}

const DRAFT_KEY = "quick_order_draft_v1";

interface FormErrors {
  name?: string;
  contactInfo?: string;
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
  const [showDock, setShowDock] = React.useState(false);
  const [contactVisible, setContactVisible] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [errors, setErrors] = React.useState<FormErrors>({});

  const [form, setForm] = React.useState<{
    name: string;
    contactInfo: string;
    scenario: string;
    platform: string;
    message: string;
    website: string;
  }>({
    name: "",
    contactInfo: "",
    scenario: PROJECT_SCENARIOS[0].value,
    platform: PLATFORM_OPTIONS[0],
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
        contactInfo: typeof saved.contactInfo === "string" ? saved.contactInfo : prev.contactInfo,
        scenario: typeof saved.scenario === "string" ? saved.scenario : prev.scenario,
        platform: typeof saved.platform === "string" ? saved.platform : prev.platform,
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
            scenario: form.scenario,
            platform: form.platform,
            message: form.message,
          })
        );
      }
    } catch {
      // Ignore storage errors
    }
  }, [form, done]);

  React.useEffect(() => {
    const onScroll = () => setShowDock(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const contactEl = document.getElementById("contact");
    if (!contactEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => setContactVisible(entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  const openOrderModal = React.useCallback(
    (scenarioOrOptions?: string | OpenOrderOptions, defaultNote?: string) => {
      const opts: OpenOrderOptions =
        typeof scenarioOrOptions === "object" && scenarioOrOptions !== null
          ? scenarioOrOptions
          : { scenario: scenarioOrOptions, note: defaultNote };

      setDone(false);
      setErrors({});
      setForm((prev) => ({
        ...prev,
        scenario: opts.scenario || PROJECT_SCENARIOS[0].value,
        platform: opts.platform || PLATFORM_OPTIONS[0],
        message: opts.note ?? "",
      }));
      setOpen(true);
    },
    []
  );

  const fallbackChannelText = React.useMemo(() => {
    const channels: string[] = [];
    if (links.telegramUrl) channels.push("تلگرام");
    if (links.whatsappUrl) channels.push("واتساپ");
    if (links.phone) channels.push("تماس تلفنی");
    return channels.length > 0
      ? `لطفاً از طریق ${channels.join(" یا ")} پیام دهید.`
      : "لطفاً چند لحظه بعد دوباره تلاش کنید.";
  }, [links.telegramUrl, links.whatsappUrl, links.phone]);

  const validateClient = (): boolean => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "لطفاً نام خود را وارد کنید (حداقل ۲ حرف).";
    }
    if (form.contactInfo.trim().length < 3) {
      nextErrors.contactInfo = "شماره تماس، آیدی تلگرام یا ایمیل معتبر وارد کنید.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    if (!validateClient()) return;

    setSubmitting(true);
    const trimmedNote = form.message.trim();
    const composedMessage = `[سناریو: ${form.scenario} | محصول: ${form.platform}]${
      trimmedNote ? ` — توضیحات: ${trimmedNote}` : ""
    }`;

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          contactInfo: form.contactInfo.trim(),
          projectType: form.platform,
          budget: form.scenario,
          message: composedMessage,
          website: form.website,
          estimatorData: {
            platform: form.platform,
            features: [form.scenario],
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
        scenario: PROJECT_SCENARIOS[0].value,
        platform: PLATFORM_OPTIONS[0],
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

  const shouldRenderDock = showDock && !contactVisible && !open;

  return (
    <QuickOrderContext.Provider value={{ openOrderModal }}>
      {children}

      {shouldRenderDock && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
          <button
            type="button"
            onClick={() => openOrderModal()}
            className="inline-flex items-center gap-2 rounded-full bg-[#C24927] hover:bg-[#A93C1E] text-white font-bold text-sm px-5 py-3 min-h-[44px] shadow-[0_14px_34px_-8px_rgba(194,73,39,0.5)] border border-white/20 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2"
          >
            <span>ثبت سفارش پروژه</span>
            <ArrowLeft className="h-4 w-4" />
          </button>

          {links.telegramUrl && (
            <a
              href={links.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="پیام مستقیم در تلگرام"
              className="min-h-[44px] min-w-[44px] rounded-full bg-white/95 backdrop-blur-md border border-[#E7E1D8] hover:border-[#B84321] text-[#1C1917] hover:text-[#B84321] flex items-center justify-center shadow-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
            >
              <Send className="h-4 w-4" />
            </a>
          )}
        </div>
      )}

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
            {(links.telegramUrl || links.whatsappUrl || links.phone) && (
              <div className="pb-5 border-b border-[#E7E1D8] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#57534E]">
                  ترجیح می‌دهید مستقیم پیام بدهید؟
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {links.telegramUrl && (
                    <a
                      href={links.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#E7E1D8] hover:border-[#B84321]/50 px-3 py-2 min-h-[44px] text-xs font-bold text-[#1C1917] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                    >
                      <Send className="h-3.5 w-3.5 text-[#B84321]" />
                      <span>تلگرام</span>
                    </a>
                  )}
                  {links.whatsappUrl && (
                    <a
                      href={links.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#E7E1D8] hover:border-emerald-500/60 px-3 py-2 min-h-[44px] text-xs font-bold text-[#1C1917] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
                      <span>واتساپ</span>
                    </a>
                  )}
                  {links.phone && (
                    <a
                      href={`tel:${links.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#E7E1D8] hover:border-[#0F766E]/60 px-3 py-2 min-h-[44px] text-xs font-bold text-[#1C1917] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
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
                  الان در چه مرحله‌ای هستید؟
                </label>
                <select
                  id="qo-scenario"
                  value={form.scenario}
                  onChange={(e) => setForm({ ...form, scenario: e.target.value })}
                  className="w-full rounded-xl bg-white border border-[#E7E1D8] focus-visible:border-[#B84321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 px-4 py-3 min-h-[44px] text-sm text-[#1C1917] transition-colors duration-200"
                >
                  {PROJECT_SCENARIOS.map((opt) => (
                    <option
                      key={opt.id}
                      value={opt.value}
                      className="bg-white text-[#1C1917]"
                    >
                      {opt.value}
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
                  value={form.platform}
                  onChange={(e) => setForm({ ...form, platform: e.target.value })}
                  className="w-full rounded-xl bg-white border border-[#E7E1D8] focus-visible:border-[#B84321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 px-4 py-3 min-h-[44px] text-sm text-[#1C1917] transition-colors duration-200"
                >
                  {PLATFORM_OPTIONS.map((opt) => (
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
                        : "border-[#E7E1D8] focus-visible:border-[#B84321]"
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
                        : "border-[#E7E1D8] focus-visible:border-[#B84321]"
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
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="مثلاً: یک اپلیکیشن سفارش آنلاین می‌خواهم..."
                  className="w-full rounded-xl bg-white border border-[#E7E1D8] focus-visible:border-[#B84321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#78716C] resize-none transition-colors duration-200"
                />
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
