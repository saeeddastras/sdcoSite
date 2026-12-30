import Link from "next/link";
import { Send, MessageCircle, Phone, Github, Linkedin } from "lucide-react";
import type { SiteSettings } from "@prisma/client";

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const validTelegram = settings.telegramUrl || null;
  const validWhatsapp = settings.whatsappUrl || null;
  const validPhone = settings.phone || null;
  const validGithub = settings.githubUrl || null;
  const validLinkedin = settings.linkedinUrl || null;

  return (
    <footer className="border-t border-[#E7DDD2] bg-[#F6EFE6] py-10">
      <div className="mx-auto max-w-[1380px] px-3 sm:px-5 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-[#4B5563]">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-center md:text-right">
            <Link
              href="/"
              className="font-extrabold text-[#111827] hover:text-[#E54D32] min-h-[44px] inline-flex items-center rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
            >
              {settings.brandName}
            </Link>
            <span className="text-[#A8A095]" aria-hidden="true">
              •
            </span>
            <span>توسعه‌دهنده ارشد اپلیکیشن موبایل و وب‌سایت اختصاصی</span>
          </div>

          <nav
            aria-label="لینک‌های فوتر"
            className="flex flex-wrap items-center justify-center gap-4 font-semibold"
          >
            <Link
              href="/#about"
              className="min-h-[44px] inline-flex items-center px-2 hover:text-[#111827] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
            >
              درباره من
            </Link>
            <Link
              href="/#services"
              className="min-h-[44px] inline-flex items-center px-2 hover:text-[#111827] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
            >
              خدمات
            </Link>
            <Link
              href="/#portfolio"
              className="min-h-[44px] inline-flex items-center px-2 hover:text-[#111827] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
            >
              نمونه‌کارها
            </Link>
            <Link
              href="/#journey"
              className="min-h-[44px] inline-flex items-center px-2 hover:text-[#111827] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
            >
              فرآیند همکاری
            </Link>
            <Link
              href="/blog"
              className="min-h-[44px] inline-flex items-center px-2 hover:text-[#111827] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
            >
              وبلاگ
            </Link>
            <Link
              href="/#contact"
              className="min-h-[44px] inline-flex items-center px-2 text-[#B43820] hover:text-[#111827] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
            >
              ثبت سفارش پروژه
            </Link>
          </nav>
        </div>

        <div className="pt-5 border-t border-[#E7DDD2] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4B5563]">
          <div>
            © ۱۴۰۵ {settings.brandName} — تمام حقوق محفوظ است.
          </div>

          {(validTelegram || validWhatsapp || validPhone || validGithub || validLinkedin) && (
            <div className="flex flex-wrap items-center justify-center gap-3">
              {validTelegram && (
                <a
                  href={validTelegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تلگرام"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-[#111827] hover:text-[#D13E24] font-semibold transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
                >
                  <Send className="h-3.5 w-3.5 text-[#E54D32]" />
                  <span>تلگرام</span>
                </a>
              )}
              {validWhatsapp && (
                <a
                  href={validWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="واتساپ"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-[#111827] hover:text-emerald-700 font-semibold transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
                  <span>واتساپ</span>
                </a>
              )}
              {validPhone && (
                <a
                  href={`tel:${validPhone}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-[#111827] hover:text-[#0F766E] font-semibold transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#0F766E]" />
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
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#4B5563] hover:text-[#111827] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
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
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#4B5563] hover:text-[#111827] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
