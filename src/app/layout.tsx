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
          className="fixed top-3 right-3 z-[120] rounded-xl bg-[#1C1917] px-4 py-2.5 min-h-[44px] inline-flex items-center text-sm font-bold text-white shadow-lg opacity-0 -translate-y-4 pointer-events-none focus:opacity-100 focus:translate-y-0 focus:pointer-events-auto focus:outline-none focus:ring-2 focus:ring-[#B84321] transition-all duration-150"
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
