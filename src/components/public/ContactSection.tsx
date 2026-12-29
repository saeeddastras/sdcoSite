"use client";

import * as React from "react";
import {
  FileDown,
  Send,
  Phone,
  MessageCircle,
  Github,
  Linkedin,
  CheckCircle2,
  Check,
  ArrowLeft,
  ArrowRight,
  Compass,
  Smartphone,
  User,
} from "lucide-react";
import type { SiteSettings } from "@prisma/client";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import {
  PROJECT_SCENARIOS,
  PLATFORM_OPTIONS,
  UNSURE_PLATFORM_OPTION,
  isRealDownloadUrl,
} from "@/lib/scenarios";

interface ContactSectionProps {
  settings: SiteSettings;
}

const DRAFT_KEY = "contact_order_draft_v1";

interface StepErrors {
  name?: string;
  contactInfo?: string;
  form?: string;
}

const WIZARD_STEPS = [
  { num: 1 as const, label: "وضعیت", icon: Compass },
  { num: 2 as const, label: "محصول", icon: Smartphone },
  { num: 3 as const, label: "تماس", icon: User },
];

export function ContactSection({ settings }: ContactSectionProps) {
  const { showToast } = useToast();
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [selectedScenario, setSelectedScenario] = React.useState(PROJECT_SCENARIOS[0].value);
  const [selectedItems, setSelectedItems] = React.useState<string[]>([PLATFORM_OPTIONS[0]]);
  const [name, setName] = React.useState("");
  const [contactInfo, setContactInfo] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [errors, setErrors] = React.useState<StepErrors>({});

  React.useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as {
        selectedScenario?: string;
        selectedItems?: string[];
        name?: string;
        contactInfo?: string;
        message?: string;
      };
      if (typeof saved.selectedScenario === "string") setSelectedScenario(saved.selectedScenario);
      if (Array.isArray(saved.selectedItems) && saved.selectedItems.length > 0) {
        setSelectedItems(saved.selectedItems);
      }
      if (typeof saved.name === "string") setName(saved.name);
      if (typeof saved.contactInfo === "string") setContactInfo(saved.contactInfo);
      if (typeof saved.message === "string") setMessage(saved.message);
    } catch {
      // Ignore storage errors
    }
  }, []);

  React.useEffect(() => {
    if (submitted) return;
    try {
      if (name || contactInfo || message || step > 1) {
        window.sessionStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({ selectedScenario, selectedItems, name, contactInfo, message })
        );
      }
    } catch {
      // Ignore storage errors
    }
  }, [selectedScenario, selectedItems, name, contactInfo, message, step, submitted]);

  const toggleItem = (item: string) => {
    setSelectedItems((prev) => {
      if (item === UNSURE_PLATFORM_OPTION) {
        return prev.includes(UNSURE_PLATFORM_OPTION) ? [] : [UNSURE_PLATFORM_OPTION];
      }
      const withoutUnsure = prev.filter((x) => x !== UNSURE_PLATFORM_OPTION);
      return withoutUnsure.includes(item)
        ? withoutUnsure.filter((x) => x !== item)
        : [...withoutUnsure, item];
    });
  };

  const fallbackChannelText = React.useMemo(() => {
    const channels: string[] = [];
    if (settings.telegramUrl) channels.push("تلگرام");
    if (settings.whatsappUrl) channels.push("واتساپ");
    if (settings.phone) channels.push("تماس تلفنی");
    return channels.length > 0
      ? `لطفاً از طریق ${channels.join(" یا ")} پیام دهید.`
      : "لطفاً چند لحظه بعد دوباره تلاش کنید.";
  }, [settings.telegramUrl, settings.whatsappUrl, settings.phone]);

  const hasPdfDownload = isRealDownloadUrl(settings.leadMagnetUrl);
  const showLeadMagnetCard = hasPdfDownload || Boolean(settings.telegramUrl);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const nextErrors: StepErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "لطفاً نام خود را وارد کنید (حداقل ۲ حرف).";
    }
    if (contactInfo.trim().length < 3) {
      nextErrors.contactInfo = "شماره تماس، آیدی تلگرام یا ایمیل معتبر وارد کنید.";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    const trimmedNote = message.trim();
    const needsSummary = selectedItems.join("، ") || "مشاوره اولیه";
    const composedMessage = `[سناریو: ${selectedScenario} | نیازها: ${needsSummary}]${
      trimmedNote ? ` — توضیحات: ${trimmedNote}` : ""
    }`;

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contactInfo: contactInfo.trim(),
          projectType: selectedItems.join(" + ") || "مشاوره پروژه",
          budget: selectedScenario,
          message: composedMessage,
          website,
          estimatorData: {
            platform: selectedScenario,
            features: selectedItems,
            estimatedPrice: "تعیین بر اساس گفتگو و نیازسنجی رایگان",
            estimatedTime: "متناسب با اولویت فازبندی",
          },
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        const msg = data.error || "لطفاً نام و راه ارتباطی خود را کامل وارد کنید.";
        setErrors({ form: msg });
        showToast(msg, "error");
        return;
      }

      setSubmitted(true);
      setName("");
      setContactInfo("");
      setMessage("");
      try {
        window.sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore storage errors
      }
      showToast("درخواست شما ثبت شد! به‌زودی برای یک گفتگوی دوستانه تماس می‌گیرم.", "success");
    } catch {
      const msg = `خطا در ارتباط با سرور. ${fallbackChannelText}`;
      setErrors({ form: msg });
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-16 studio-bg-clean">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Right Side (RTL Start): Compact Espresso Direct Panel */}
          <div className="lg:col-span-5 rounded-3xl bg-[#1C1917] text-[#FAF8F5] p-6 sm:p-7 flex flex-col justify-between gap-6 min-w-0">
            <div className="space-y-2.5">
              <span className="inline-flex items-center rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-semibold text-[#FBBF24]">
                ثبت سفارش پروژه
              </span>
              <h2 className="text-lg sm:text-xl lg:text-[22px] font-bold text-white leading-snug">
                پروژه‌تان را شروع کنید
              </h2>
              <p className="text-xs sm:text-[13px] text-stone-300 leading-6">
                مشاوره اولیه رایگان و پاسخ‌گویی مستقیم.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap gap-2">
                {settings.telegramUrl && (
                  <a
                    href={settings.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-[#C24927] border border-white/15 hover:border-[#C24927] px-3.5 py-2 min-h-[44px] text-xs font-bold text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>تلگرام</span>
                  </a>
                )}
                {settings.whatsappUrl && (
                  <a
                    href={settings.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-emerald-700 border border-white/15 hover:border-emerald-600 px-3.5 py-2 min-h-[44px] text-xs font-bold text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>واتساپ</span>
                  </a>
                )}
                {settings.phone && (
                  <a
                    href={`tel:${settings.phone}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 px-3.5 py-2 min-h-[44px] text-xs font-bold text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span dir="ltr" className="tabular-nums">
                      {settings.phone}
                    </span>
                  </a>
                )}
                {settings.githubUrl && (
                  <a
                    href={settings.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="گیت‌هاب"
                    className="inline-flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 h-11 w-11 text-stone-200 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
                {settings.linkedinUrl && (
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="لینکدین"
                    className="inline-flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 h-11 w-11 text-stone-200 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
              </div>

              {showLeadMagnetCard && (
                <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-medium text-stone-300 truncate">
                    {settings.leadMagnetTitle}
                  </span>
                  {hasPdfDownload ? (
                    <a
                      href={settings.leadMagnetUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-[#FBBF24] hover:text-white min-h-[40px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
                    >
                      <FileDown className="h-3.5 w-3.5" />
                      <span>PDF</span>
                    </a>
                  ) : (
                    <a
                      href={settings.telegramUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-[#FBBF24] hover:text-white min-h-[40px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>دریافت</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Left Side (RTL End): Iconic 3-Step Order Wizard */}
          <div
            id="order-experience"
            className="lg:col-span-7 rounded-3xl bg-white/95 backdrop-blur-md border border-[#E7DDD2] p-6 sm:p-7 min-w-0 warm-shadow flex flex-col"
          >
            {submitted ? (
              <div className="my-auto py-8 text-center space-y-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-700">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#1C1917]">
                  سفارش شما ثبت شد
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] max-w-sm mx-auto leading-6">
                  جزئیات را بررسی می‌کنم و خیلی زود تماس می‌گیرم.
                </p>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setStep(1);
                  }}
                >
                  ثبت درخواست جدید
                </Button>
              </div>
            ) : (
              <div className="space-y-5 flex-1 flex flex-col">
                {/* Iconic 3-Step Progress Bar */}
                <div className="grid grid-cols-3 gap-2 pb-4 border-b border-[#E7DDD2]">
                  {WIZARD_STEPS.map((item) => {
                    const StepIcon = item.icon;
                    const isActive = step === item.num;
                    const isDone = step > item.num;
                    return (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => setStep(item.num)}
                        aria-current={isActive ? "step" : undefined}
                        className={`flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 min-h-[44px] border text-xs font-bold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] tabular-nums ${
                          isActive
                            ? "bg-[#C24927] border-[#C24927] text-white"
                            : isDone
                            ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                            : "bg-[#FAF6F0] border-[#E7DDD2] text-[#57534E] hover:text-[#1C1917]"
                        }`}
                      >
                        {isDone ? (
                          <Check className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <StepIcon className="h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Step 1 */}
                {step === 1 && (
                  <div className="space-y-4 flex-1 flex flex-col">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {PROJECT_SCENARIOS.map((sc) => {
                        const active = sc.value === selectedScenario;
                        return (
                          <button
                            key={sc.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedScenario(sc.value)}
                            className={`text-right rounded-2xl p-3.5 min-h-[44px] border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] ${
                              active
                                ? "bg-[#FAF6F0] border-[#B84321] ring-1 ring-[#B84321]/20"
                                : "bg-white border-[#E7DDD2] hover:bg-[#FAF6F0]"
                            }`}
                          >
                            <div className="font-bold text-xs sm:text-sm text-[#1C1917] mb-0.5">
                              {sc.title}
                            </div>
                            <div className="text-[11px] text-[#57534E] line-clamp-1">
                              {sc.ctaLabel}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex justify-end pt-1 mt-auto">
                      <Button size="sm" type="button" onClick={() => setStep(2)}>
                        <span>ادامه</span>
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2 */}
                {step === 2 && (
                  <div className="space-y-4 flex-1 flex flex-col">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {PLATFORM_OPTIONS.map((item) => {
                        const checked = selectedItems.includes(item);
                        const inputId = `deliverable-${item}`;
                        return (
                          <label
                            key={item}
                            htmlFor={inputId}
                            className={`flex items-center gap-2.5 rounded-2xl p-3.5 min-h-[48px] border cursor-pointer transition-colors duration-200 ${
                              checked
                                ? "bg-[#FAF6F0] border-[#B84321] text-[#1C1917]"
                                : "bg-white border-[#E7DDD2] text-[#57534E] hover:bg-[#FAF6F0]"
                            }`}
                          >
                            <input
                              id={inputId}
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleItem(item)}
                              className="h-4 w-4 accent-[#C24927] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
                            />
                            <span className="text-xs sm:text-sm font-bold">{item}</span>
                          </label>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between pt-1 mt-auto gap-3">
                      <Button size="sm" type="button" variant="secondary" onClick={() => setStep(1)}>
                        <ArrowRight className="h-3.5 w-3.5" />
                        <span>قبلی</span>
                      </Button>
                      <Button size="sm" type="button" onClick={() => setStep(3)}>
                        <span>ادامه</span>
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3 */}
                {step === 3 && (
                  <form onSubmit={handleSubmit} noValidate className="space-y-3.5 flex-1 flex flex-col">
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        tabIndex={-1}
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    {errors.form && (
                      <div
                        role="alert"
                        className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-800"
                      >
                        {errors.form}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold text-[#1C1917] mb-1"
                        >
                          نام *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          minLength={2}
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="علی رضایی"
                          className={`w-full rounded-xl bg-[#FAF6F0] border px-3.5 py-2.5 min-h-[44px] text-xs sm:text-sm text-[#1C1917] placeholder:text-[#78716C] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 ${
                            errors.name
                              ? "border-rose-500 focus-visible:border-rose-500"
                              : "border-[#E7DDD2] focus-visible:border-[#B84321]"
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1 text-[11px] font-medium text-rose-700"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="contact-info"
                          className="block text-xs font-bold text-[#1C1917] mb-1"
                        >
                          موبایل یا تلگرام *
                        </label>
                        <input
                          id="contact-info"
                          type="text"
                          required
                          minLength={3}
                          autoComplete="tel"
                          dir="ltr"
                          aria-invalid={Boolean(errors.contactInfo)}
                          aria-describedby={errors.contactInfo ? "contact-info-error" : undefined}
                          value={contactInfo}
                          onChange={(e) => {
                            setContactInfo(e.target.value);
                            if (errors.contactInfo) {
                              setErrors((prev) => ({ ...prev, contactInfo: undefined }));
                            }
                          }}
                          placeholder="0912... / @id"
                          className={`w-full rounded-xl bg-[#FAF6F0] border px-3.5 py-2.5 min-h-[44px] text-xs sm:text-sm text-[#1C1917] placeholder:text-[#78716C] text-left tabular-nums transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 ${
                            errors.contactInfo
                              ? "border-rose-500 focus-visible:border-rose-500"
                              : "border-[#E7DDD2] focus-visible:border-[#B84321]"
                          }`}
                        />
                        {errors.contactInfo && (
                          <p
                            id="contact-info-error"
                            role="alert"
                            className="mt-1 text-[11px] font-medium text-rose-700"
                          >
                            {errors.contactInfo}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold text-[#1C1917] mb-1"
                      >
                        توضیح کوتاه (اختیاری)
                      </label>
                      <textarea
                        id="contact-message"
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="بازه زمانی یا نمونه مشابه..."
                        className="w-full rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] focus-visible:border-[#B84321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 px-3.5 py-2 text-xs sm:text-sm text-[#1C1917] placeholder:text-[#78716C] resize-none transition-colors duration-200"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1 mt-auto">
                      <Button size="sm" type="button" variant="secondary" onClick={() => setStep(2)}>
                        <ArrowRight className="h-3.5 w-3.5" />
                        <span>قبلی</span>
                      </Button>
                      <Button size="sm" type="submit" loading={submitting} className="flex-1">
                        ثبت سفارش پروژه
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
