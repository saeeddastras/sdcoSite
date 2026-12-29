import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { ToastProvider } from "@/components/ui/Toast";
import { MotionProvider } from "@/components/public/MotionProvider";
import "./globals.css";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-studio",
});

export const metadata: Metadata = {
  title: {
    default: "سعید دسترس | طراحی و ساخت اپلیکیشن موبایل و وب‌سایت",
    template: "%s | سعید دسترس",
  },
  description:
    "طراحی و ساخت اپلیکیشن‌های موبایل (Flutter و Android) و وب‌سایت‌های اختصاصی؛ همکاری مستقیم، صمیمی و مرحله‌ای از ایده تا انتشار در مارکت.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={ibmPlexArabic.variable} suppressHydrationWarning>
      <body className="antialiased bg-[#FAF6F0] text-[#1C1917] min-h-screen" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[120] focus:rounded-xl focus:bg-[#1C1917] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B84321]"
        >
          پرش به محتوای اصلی
        </a>
        <MotionProvider>
          <ToastProvider>{children}</ToastProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
