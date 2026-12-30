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
  Sparkles,
  Clock,
  ShieldCheck,
  Layers,
  MessageSquareHeart,
  Store,
  Lightbulb,
  Wrench,
  HelpCircle,
} from "lucide-react";
import type { SiteSettings } from "@prisma/client";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { useQuickOrder } from "@/components/public/QuickOrderModal";
import {
  ORDER_STAGES,
  ORDER_PRODUCTS,
  ORDER_TIMELINES,
  UNSURE_PLATFORM_OPTION,
  isRealDownloadUrl,
} from "@/lib/scenarios";

interface ContactSectionProps {
  settings: SiteSettings;
}

const DRAFT_KEY = "contact_order_draft_v2";

interface StepErrors {
  name?: string;
  contactInfo?: string;
  message?: string;
  form?: string;
}

const STAGE_ICONS = {
  "grow-business": Store,
  "new-idea": Lightbulb,
  "organize-system": Layers,
  "upgrade-rescue": Wrench,
  "just-explore": HelpCircle,
} as const;

const CONTACT_CHANNELS = [
  { id: "تلگرام", label: "تلگرام", icon: Send },
  { id: "واتساپ", label: "واتساپ", icon: MessageCircle },
  { id: "تماس تلفنی", label: "تماس تلفنی", icon: Phone },
  { id: "فرقی نمی‌کند", label: "هر روشی راحت‌ترید", icon: MessageSquareHeart },
] as const;

const WIZARD_STEPS = [
  { num: 1 as const, shortLabel: "موقعیت", label: "موقعیت شما" },
  { num: 2 as const, shortLabel: "نیاز", label: "نیاز و زمان" },
  { num: 3 as const, shortLabel: "تماس", label: "اطلاعات تماس" },
];

export function ContactSection({ settings }: ContactSectionProps) {
  const { showToast } = useToast();
  const { preset } = useQuickOrder();
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [selectedStageId, setSelectedStageId] = React.useState<string>(ORDER_STAGES[0].id);
  const [selectedProducts, setSelectedProducts] = React.useState<string[]>([ORDER_PRODUCTS[0]]);
  const [selectedTimeline, setSelectedTimeline] = React.useState<string>(ORDER_TIMELINES[1].label);
  const [preferredChannel, setPreferredChannel] = React.useState<string>(CONTACT_CHANNELS[0].id);

  const [name, setName] = React.useState("");
  const [contactInfo, setContactInfo] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [errors, setErrors] = React.useState<StepErrors>({});

  const currentStage =
    ORDER_STAGES.find((s) => s.id === selectedStageId) ?? ORDER_STAGES[0];

  React.useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as {
        step?: number;
        selectedStageId?: string;
        selectedProducts?: string[];
        selectedTimeline?: string;
        preferredChannel?: string;
        name?: string;
        contactInfo?: string;
        message?: string;
      };
      if (saved.step === 1 || saved.step === 2 || saved.step === 3) {
        setStep(saved.step);
      }
      if (
        typeof saved.selectedStageId === "string" &&
        ORDER_STAGES.some((s) => s.id === saved.selectedStageId)
      ) {
        setSelectedStageId(saved.selectedStageId);
      }
      if (Array.isArray(saved.selectedProducts) && saved.selectedProducts.length > 0) {
        setSelectedProducts(saved.selectedProducts);
      }
      if (typeof saved.selectedTimeline === "string") {
        setSelectedTimeline(saved.selectedTimeline);
      }
      if (typeof saved.preferredChannel === "string") {
        setPreferredChannel(saved.preferredChannel);
      }
      if (typeof saved.name === "string") setName(saved.name);
      if (typeof saved.contactInfo === "string") setContactInfo(saved.contactInfo);
      if (typeof saved.message === "string") setMessage(saved.message);
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Apply presets triggered from Hero, Services, Navbar, About, Journey, or FAQ
  React.useEffect(() => {
    if (!preset) return;
    setSubmitted(false);
    setErrors({});
    if (preset.stageId) {
      setSelectedStageId(preset.stageId);
    }
    if (preset.product) {
      setSelectedProducts([preset.product]);
    }
    if (preset.note !== undefined) {
      setMessage(preset.note);
    }
  }, [preset]);

  React.useEffect(() => {
    if (submitted) return;
    try {
      if (name || contactInfo || message || step > 1) {
        window.sessionStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({
            step,
            selectedStageId,
            selectedProducts,
            selectedTimeline,
            preferredChannel,
            name,
            contactInfo,
            message,
          })
        );
      }
    } catch {
      // Ignore storage errors
    }
  }, [
    selectedStageId,
    selectedProducts,
    selectedTimeline,
    preferredChannel,
    name,
    contactInfo,
    message,
    step,
    submitted,
  ]);

  const toggleProduct = (item: string) => {
    setSelectedProducts((prev) => {
      if (item === UNSURE_PLATFORM_OPTION) {
        return prev.includes(UNSURE_PLATFORM_OPTION)
          ? [ORDER_PRODUCTS[0]]
          : [UNSURE_PLATFORM_OPTION];
      }
      const withoutUnsure = prev.filter((x) => x !== UNSURE_PLATFORM_OPTION);
      if (withoutUnsure.includes(item)) {
        return withoutUnsure.length > 1
          ? withoutUnsure.filter((x) => x !== item)
          : withoutUnsure;
      }
      return [...withoutUnsure, item];
    });
  };

  const validTelegram = settings.telegramUrl || null;
  const validWhatsapp = settings.whatsappUrl || null;
  const validPhone = settings.phone || null;
  const validGithub = settings.githubUrl || null;
  const validLinkedin = settings.linkedinUrl || null;

  const fallbackChannelText = React.useMemo(() => {
    const channels: string[] = [];
    if (validTelegram) channels.push("تلگرام");
    if (validWhatsapp) channels.push("واتساپ");
    if (validPhone) channels.push("تماس تلفنی");
    return channels.length > 0
      ? `لطفاً از طریق ${channels.join(" یا ")} پیام دهید.`
      : "لطفاً چند لحظه بعد دوباره تلاش کنید.";
  }, [validTelegram, validWhatsapp, validPhone]);

  const hasPdfDownload = isRealDownloadUrl(settings.leadMagnetUrl);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const nextErrors: StepErrors = {};
    const trimmedName = name.trim();
    const trimmedContact = contactInfo.trim();
    const trimmedMsg = message.trim();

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

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    const needsSummary = selectedProducts.join("، ") || "مشاوره اولیه";
    const composedMessage = `[موقعیت: ${currentStage.title} | نیازها: ${needsSummary} | اولویت: ${selectedTimeline} | روش تماس ترجیحی: ${preferredChannel}]${
      trimmedMsg ? `\nتوضیحات کارفرما: ${trimmedMsg}` : ""
    }`;

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          contactInfo: trimmedContact,
          projectType: selectedProducts.join(" + ") || "مشاوره پروژه",
          budget: selectedTimeline,
          message: composedMessage,
          website,
          estimatorData: {
            platform: currentStage.title,
            features: [...selectedProducts, `روش تماس: ${preferredChannel}`],
            estimatedPrice: "برآورد شفاف پس از گفتگوی رایگان",
            estimatedTime: selectedTimeline,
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
      showToast("درخواست شما با موفقیت ثبت شد! به‌زودی برای هماهنگی پیام می‌دهم.", "success");
    } catch {
      const msg = `خطا در ارتباط با سرور. ${fallbackChannelText}`;
      setErrors({ form: msg });
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-20 border-t border-[#E7DDD2] studio-bg-mesh">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF2EB] border border-[#ECCFBC] px-3.5 py-1.5 text-xs font-bold text-[#9A3412]">
            <Sparkles className="h-3.5 w-3.5 text-[#C24927]" />
            <span>شروع همکاری شفاف و بدون تعهد</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-[30px] font-bold text-[#1C1917] leading-[1.35] text-balance">
            بیایید درباره پروژه و کسب‌وکار شما حرف بزنیم
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] leading-[1.8] text-pretty">
            به جای فرم‌های کلیشه‌ای، در ۳ انتخاب ساده مشخص کنید کجای مسیر هستید؛
            بلافاصله پیشنهاد مناسب کارتان را می‌بینید و برآورد شفاف دریافت می‌کنید.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Right Side (RTL Start): Live Dynamic Project Brief & Direct Channels */}
          <div className="lg:col-span-5 rounded-3xl bg-[#1C1917] text-[#FAF6F0] border border-[#292524] p-6 sm:p-8 flex flex-col justify-between gap-6 min-w-0">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold text-[#FBBF24]">
                  <Compass className="h-3.5 w-3.5" />
                  <span>خلاصه زنده سفارش شما</span>
                </span>
                <span className="text-xs font-semibold text-[#D6CFC4] tabular-nums">
                  گام {step === 1 ? "۱" : step === 2 ? "۲" : "۳"} از ۳
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#FBBF24]">
                  {currentStage.shortLabel}
                </div>
                <h3 className="text-lg font-bold text-white leading-[1.5]">
                  {currentStage.outcome}
                </h3>
              </div>

              {/* Dynamic Deliverables */}
              <div className="pt-4 border-t border-white/15 space-y-2.5">
                <div className="text-xs font-bold text-[#D6CFC4]">
                  تمرکز من در این سناریو:
                </div>
                <ul className="space-y-2">
                  {currentStage.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-[13px] text-[#FAF6F0] leading-6"
                    >
                      <Check className="h-4 w-4 text-[#FBBF24] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Selected Choices Summary */}
              <div className="pt-4 border-t border-white/15 space-y-2 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[#A8A095] shrink-0">موارد انتخابی:</span>
                  <span className="font-semibold text-white text-left">
                    {selectedProducts.join("، ")}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#A8A095]">زمان‌بندی:</span>
                  <span className="font-semibold text-white">{selectedTimeline}</span>
                </div>
              </div>

              {/* Post-Submit Process */}
              <div className="pt-4 border-t border-white/15 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#FBBF24]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>بعد از ثبت درخواست چه می‌شود؟</span>
                </div>
                <ol className="space-y-1.5 text-xs text-[#E7DDD2] leading-6">
                  <li>۱. حداکثر تا ۴ ساعت کاری مستقیماً با شما ارتباط می‌گیرم.</li>
                  <li>۲. گفتگوی رایگان برای شناخت دقیق نیاز کسب‌وکارتان انجام می‌شود.</li>
                  <li>۳. پیش از هر پرداختی، مراحل و برآورد شفاف را دریافت می‌کنید.</li>
                </ol>
              </div>
            </div>

            {/* Direct Channels + Real PDF Download Only */}
            {(validTelegram || validWhatsapp || validPhone || validGithub || validLinkedin || hasPdfDownload) && (
              <div className="pt-4 border-t border-white/15 space-y-4">
                {(validTelegram || validWhatsapp || validPhone || validGithub || validLinkedin) && (
                  <div className="flex flex-wrap items-center gap-2">
                    {validTelegram && (
                      <a
                        href={validTelegram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-[#C24927] border border-white/15 hover:border-[#C24927] px-3 py-2 min-h-[44px] text-xs font-bold text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>تلگرام</span>
                      </a>
                    )}
                    {validWhatsapp && (
                      <a
                        href={validWhatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-emerald-700 border border-white/15 hover:border-emerald-600 px-3 py-2 min-h-[44px] text-xs font-bold text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>واتساپ</span>
                      </a>
                    )}
                    {validPhone && (
                      <a
                        href={`tel:${validPhone}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-2 min-h-[44px] text-xs font-bold text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span dir="ltr" className="tabular-nums">
                          {validPhone}
                        </span>
                      </a>
                    )}
                    {validGithub && (
                      <a
                        href={validGithub}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="گیت‌هاب"
                        className="inline-flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 h-11 w-11 text-stone-200 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {validLinkedin && (
                      <a
                        href={validLinkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="لینکدین"
                        className="inline-flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 h-11 w-11 text-stone-200 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                )}

                {hasPdfDownload && (
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-stone-300 truncate">
                      {settings.leadMagnetTitle}
                    </span>
                    <a
                      href={settings.leadMagnetUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 text-xs font-bold text-[#FBBF24] hover:text-white min-h-[44px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-lg"
                    >
                      <FileDown className="h-4 w-4" />
                      <span>دانلود PDF</span>
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Left Side (RTL End): Canonical 3-Step Conversational Scenario Builder */}
          <div
            id="order-experience"
            className="scroll-mt-24 lg:col-span-7 rounded-3xl bg-white border border-[#E7DDD2] p-6 sm:p-8 min-w-0 flex flex-col"
          >
            {submitted ? (
              <div className="my-auto py-8 text-center space-y-5">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-700">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[#1C1917]">
                    پرونده پروژه شما با موفقیت ثبت شد
                  </h3>
                  <p className="text-sm text-[#57534E] max-w-md mx-auto leading-7">
                    حداکثر تا ۴ ساعت کاری از طریق «{preferredChannel}» با شما تماس
                    می‌گیرم تا درباره جزئیات، زمان‌بندی و برآورد شفاف صحبت کنیم.
                  </p>
                </div>

                <div className="max-w-md mx-auto rounded-2xl bg-[#FAF6F0] border border-[#E7DDD2] p-4 text-right text-xs text-[#292524] space-y-1.5">
                  <div>
                    <strong className="text-[#1C1917]">موقعیت انتخاب‌شده:</strong>{" "}
                    {currentStage.title}
                  </div>
                  <div>
                    <strong className="text-[#1C1917]">نیازها:</strong>{" "}
                    {selectedProducts.join("، ")}
                  </div>
                  <div>
                    <strong className="text-[#1C1917]">زمان‌بندی:</strong>{" "}
                    {selectedTimeline}
                  </div>
                </div>

                <Button
                  size="md"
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
              <div className="space-y-6 flex-1 flex flex-col">
                {/* 3-Step Interactive Progress Header (High-Contrast Badges & Non-Truncating Labels) */}
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5 pb-5 border-b border-[#E7DDD2]">
                  {WIZARD_STEPS.map((item) => {
                    const isActive = step === item.num;
                    const isDone = step > item.num;
                    return (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => setStep(item.num)}
                        aria-current={isActive ? "step" : undefined}
                        className={`flex items-center justify-center gap-1.5 sm:gap-2 rounded-2xl py-2.5 px-2 sm:px-3 min-h-[46px] border text-xs sm:text-sm font-bold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] tabular-nums ${
                          isActive
                            ? "bg-[#C24927] border-[#C24927] text-white"
                            : isDone
                              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                              : "bg-[#FAF6F0] border-[#E7DDD2] text-[#57534E] hover:text-[#1C1917]"
                        }`}
                      >
                        <span
                          className={`h-6 w-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                            isActive
                              ? "bg-[#1C1917] text-white"
                              : isDone
                                ? "bg-emerald-700 text-white"
                                : "bg-[#E7DDD2] text-[#1C1917]"
                          }`}
                        >
                          {isDone ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : item.num === 1 ? (
                            "۱"
                          ) : item.num === 2 ? (
                            "۲"
                          ) : (
                            "۳"
                          )}
                        </span>
                        <span className="sm:hidden">{item.shortLabel}</span>
                        <span className="hidden sm:inline">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Step 1: Real Business Situation */}
                {step === 1 && (
                  <div className="space-y-4 flex-1 flex flex-col">
                    <div className="space-y-1">
                      <h3 className="text-base sm:text-lg font-bold text-[#1C1917]">
                        الان در چه موقعیتی هستید؟
                      </h3>
                      <p className="text-xs sm:text-sm text-[#57534E]">
                        با انتخاب وضعیت واقعی‌تان، خلاصه پیشنهادی این بخش برایتان شخصی‌سازی می‌شود.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {ORDER_STAGES.map((stage) => {
                        const StageIcon = STAGE_ICONS[stage.id];
                        const active = stage.id === selectedStageId;
                        return (
                          <button
                            key={stage.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedStageId(stage.id)}
                            className={`w-full text-right rounded-2xl px-4 py-3 min-h-[52px] border flex items-center justify-between gap-3 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] ${
                              active
                                ? "bg-[#FAF2EB] border-[#C24927] ring-1 ring-[#C24927]/25"
                                : "bg-white border-[#E7DDD2] hover:bg-[#FAF6F0]"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                  active
                                    ? "bg-[#C24927] text-white"
                                    : "bg-[#FAF6F0] text-[#57534E]"
                                }`}
                              >
                                <StageIcon className="h-4 w-4" />
                              </span>
                              <span className="text-xs sm:text-sm font-bold text-[#1C1917]">
                                {stage.title}
                              </span>
                            </div>
                            <span
                              aria-hidden="true"
                              className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${
                                active
                                  ? "bg-[#C24927] border-[#C24927] text-white"
                                  : "border-[#D6CFC4] bg-white"
                              }`}
                            >
                              {active && <Check className="h-3 w-3" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex justify-end pt-2 mt-auto">
                      <Button size="lg" type="button" onClick={() => setStep(2)}>
                        <span>ادامه به انتخاب نیاز و زمان</span>
                        <ArrowLeft className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: What to Build + Preferred Timeline */}
                {step === 2 && (
                  <div className="space-y-6 flex-1 flex flex-col">
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <h3 className="text-base sm:text-lg font-bold text-[#1C1917]">
                          چه محصولی مدنظرتان است؟
                        </h3>
                        <p className="text-xs sm:text-sm text-[#57534E]">
                          می‌توانید یک یا چند مورد را انتخاب کنید.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {ORDER_PRODUCTS.map((item) => {
                          const checked = selectedProducts.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              aria-pressed={checked}
                              onClick={() => toggleProduct(item)}
                              className={`flex items-center justify-between gap-2.5 rounded-2xl p-3.5 min-h-[52px] border text-right cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] ${
                                checked
                                  ? "bg-[#FAF2EB] border-[#C24927] text-[#1C1917]"
                                  : "bg-white border-[#E7DDD2] text-[#57534E] hover:bg-[#FAF6F0]"
                              }`}
                            >
                              <span className="text-xs sm:text-sm font-bold">{item}</span>
                              <span
                                aria-hidden="true"
                                className={`h-5 w-5 rounded-md border flex items-center justify-center shrink-0 ${
                                  checked
                                    ? "bg-[#C24927] border-[#C24927] text-white"
                                    : "border-[#D6CFC4] bg-white"
                                }`}
                              >
                                {checked && <Check className="h-3 w-3" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-[#E7DDD2]">
                      <div className="text-sm font-bold text-[#1C1917]">
                        زمان‌بندی مدنظرتان برای شروع:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {ORDER_TIMELINES.map((tl) => {
                          const active = selectedTimeline === tl.label;
                          return (
                            <button
                              key={tl.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setSelectedTimeline(tl.label)}
                              className={`rounded-2xl px-3.5 py-2.5 min-h-[46px] border text-xs font-bold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] ${
                                active
                                  ? "bg-[#1C1917] border-[#1C1917] text-white"
                                  : "bg-[#FAF6F0] border-[#E7DDD2] text-[#57534E] hover:text-[#1C1917]"
                              }`}
                            >
                              {tl.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 mt-auto gap-3">
                      <Button size="md" type="button" variant="secondary" onClick={() => setStep(1)}>
                        <ArrowRight className="h-4 w-4" />
                        <span>قبلی</span>
                      </Button>
                      <Button size="lg" type="button" onClick={() => setStep(3)}>
                        <span>مرحله آخر: ثبت تماس</span>
                        <ArrowLeft className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Preferred Contact Channel + Simple Details */}
                {step === 3 && (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4 flex-1 flex flex-col">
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

                    <div className="space-y-2">
                      <span className="block text-sm font-bold text-[#1C1917]">
                        ترجیح می‌دهید از چه طریقی پاسخ بدهم؟
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {CONTACT_CHANNELS.map((ch) => {
                          const ChIcon = ch.icon;
                          const active = preferredChannel === ch.id;
                          return (
                            <button
                              key={ch.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setPreferredChannel(ch.id)}
                              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 min-h-[44px] border text-xs font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] ${
                                active
                                  ? "bg-[#FAF2EB] border-[#C24927] text-[#B84321]"
                                  : "bg-[#FAF6F0] border-[#E7DDD2] text-[#57534E] hover:text-[#1C1917]"
                              }`}
                            >
                              <ChIcon className="h-3.5 w-3.5 shrink-0" />
                              <span className="truncate">{ch.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-bold text-[#1C1917] mb-1.5"
                        >
                          نام شما *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          minLength={2}
                          maxLength={120}
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="مثلاً: علی رضایی"
                          className={`w-full rounded-xl bg-[#FAF6F0] border px-4 py-3 min-h-[44px] text-sm text-[#1C1917] placeholder:text-[#78716C] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 ${
                            errors.name
                              ? "border-rose-500 focus-visible:border-rose-500"
                              : "border-[#E7DDD2] focus-visible:border-[#B84321]"
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1 text-xs font-medium text-rose-700"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="contact-info"
                          className="block text-sm font-bold text-[#1C1917] mb-1.5"
                        >
                          شماره تماس یا آیدی *
                        </label>
                        <input
                          id="contact-info"
                          type="text"
                          required
                          minLength={3}
                          maxLength={160}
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
                          className={`w-full rounded-xl bg-[#FAF6F0] border px-4 py-3 min-h-[44px] text-sm text-[#1C1917] placeholder:text-[#78716C] text-left tabular-nums transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 ${
                            errors.contactInfo
                              ? "border-rose-500 focus-visible:border-rose-500"
                              : "border-[#E7DDD2] focus-visible:border-[#B84321]"
                          }`}
                        />
                        {errors.contactInfo && (
                          <p
                            id="contact-info-error"
                            role="alert"
                            className="mt-1 text-xs font-medium text-rose-700"
                          >
                            {errors.contactInfo}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-bold text-[#1C1917] mb-1.5"
                      >
                        توضیح کوتاه درباره کسب‌وکار یا ایده‌تان (اختیاری)
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        maxLength={3500}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "contact-message-error" : undefined}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder="مثلاً: یک کلینیک زیبایی داریم و می‌خواهیم نوبت‌دهی آنلاین و یادآوری پیامکی داشته باشیم..."
                        className="w-full rounded-xl bg-[#FAF6F0] border border-[#E7DDD2] focus-visible:border-[#B84321] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]/30 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#78716C] resize-none transition-colors duration-200"
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-rose-700"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2.5 pt-1 mt-auto">
                      <div className="flex items-center gap-3">
                        <Button size="md" type="button" variant="secondary" onClick={() => setStep(2)}>
                          <ArrowRight className="h-4 w-4" />
                          <span>قبلی</span>
                        </Button>
                        <Button size="lg" type="submit" loading={submitting} className="flex-1">
                          <span>ارسال درخواست و دریافت پیشنهاد شفاف</span>
                          <ArrowLeft className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="flex items-center justify-center gap-1.5 text-xs text-[#57534E]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#0F766E] shrink-0" />
                        <span>بدون تعهد مالی — پاسخ مستقیم از {settings.brandName}</span>
                      </p>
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
