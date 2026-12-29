"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "ورود ناموفق بود.");
        return;
      }

      showToast("ورود با موفقیت انجام شد.", "success");
      router.push("/admin");
      router.refresh();
    } catch {
      setError("خطا در برقراری ارتباط با سرور.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen warm-hero-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white border border-[#E7E1D8] p-7 sm:p-8 warm-shadow">
        <div className="flex flex-col items-center text-center mb-7">
          <span className="h-12 w-12 rounded-2xl bg-[#D95D39]/12 border border-[#D95D39]/25 flex items-center justify-center text-[#D95D39] mb-4">
            <Lock className="h-5 w-5" />
          </span>
          <h1 className="text-xl font-extrabold text-[#1C1917]">ورود به پنل مدیریت</h1>
          <p className="text-xs text-[#57534E] mt-1.5">
            برای مدیریت نمونه‌کارها، مقالات، سوالات و درخواست‌ها وارد شوید
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-semibold text-rose-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-bold text-[#1C1917] mb-1.5">
              ایمیل مدیر
            </label>
            <input
              id="admin-email"
              type="email"
              dir="ltr"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] focus:border-[#D95D39] px-4 py-3 text-sm text-[#1C1917] text-left outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-pass" className="block text-xs font-bold text-[#1C1917] mb-1.5">
              رمز عبور
            </label>
            <input
              id="admin-pass"
              type="password"
              dir="ltr"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] focus:border-[#D95D39] px-4 py-3 text-sm text-[#1C1917] text-left outline-none"
            />
          </div>

          <Button type="submit" size="lg" loading={loading} className="w-full mt-2">
            ورود به داشبورد
          </Button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#E7E1D8] text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#1C1917] transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            <span>بازگشت به صفحه اصلی سایت</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
