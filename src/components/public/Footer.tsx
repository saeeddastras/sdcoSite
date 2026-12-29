import Link from "next/link";
import type { SiteSettings } from "@prisma/client";

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  return (
    <footer className="border-t border-[#E7E1D8] bg-[#F3EFE8] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-[#57534E]">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-center sm:text-right">
          <Link
            href="/"
            className="font-extrabold text-[#1C1917] hover:text-[#B84321] min-h-[44px] inline-flex items-center rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            {settings.brandName}
          </Link>
          <span className="text-[#A8A095]" aria-hidden="true">
            •
          </span>
          <span>استودیو تخصصی توسعه اپلیکیشن موبایل و وب‌سایت</span>
        </div>

        <nav
          aria-label="لینک‌های فوتر"
          className="flex flex-wrap items-center justify-center gap-4 font-semibold"
        >
          <Link
            href="/#services"
            className="min-h-[44px] inline-flex items-center px-2 hover:text-[#1C1917] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            خدمات
          </Link>
          <Link
            href="/#portfolio"
            className="min-h-[44px] inline-flex items-center px-2 hover:text-[#1C1917] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            نمونه‌کارها
          </Link>
          <Link
            href="/#journey"
            className="min-h-[44px] inline-flex items-center px-2 hover:text-[#1C1917] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            فرآیند همکاری
          </Link>
          <Link
            href="/blog"
            className="min-h-[44px] inline-flex items-center px-2 hover:text-[#1C1917] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            مقالات
          </Link>
          <Link
            href="/#contact"
            className="min-h-[44px] inline-flex items-center px-2 text-[#B84321] hover:text-[#1C1917] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321]"
          >
            ثبت سفارش پروژه
          </Link>
        </nav>
      </div>
    </footer>
  );
}
