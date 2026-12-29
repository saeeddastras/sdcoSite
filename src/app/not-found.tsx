import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen warm-hero-bg flex items-center justify-center p-6">
      <div className="text-center max-w-md space-y-4">
        <span dir="ltr" className="text-6xl font-extrabold text-[#D95D39] block">
          404
        </span>
        <h1 className="text-2xl font-extrabold text-[#1C1917]">صفحه مورد نظر یافت نشد</h1>
        <p className="text-sm text-[#57534E] leading-7">
          ممکن است آدرس تغییر کرده باشد یا این مطلب حذف شده باشد.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-2xl bg-[#D95D39] hover:bg-[#C24927] text-white font-bold text-sm px-6 py-3 transition-colors"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </main>
  );
}
