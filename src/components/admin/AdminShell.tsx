"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  Briefcase,
  Inbox,
  Settings,
  HelpCircle,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { useToast } from "@/components/ui/Toast";

interface AdminShellProps {
  brandName: string;
  unreadCount: number;
  children: React.ReactNode;
}

const ADMIN_NAV = [
  { href: "/admin", label: "داشبورد و وضعیت سریع", icon: LayoutDashboard, exact: true },
  { href: "/admin/projects", label: "نمونه‌کارها (Portfolio)", icon: FolderKanban },
  { href: "/admin/posts", label: "وبلاگ و سئو (CMS)", icon: FileText },
  { href: "/admin/faq", label: "سوالات متداول (FAQ)", icon: HelpCircle },
  { href: "/admin/experience", label: "سوابق و نظرات کارفرماها", icon: Briefcase },
  { href: "/admin/inquiries", label: "درخواست‌های پروژه", icon: Inbox, showBadge: true },
  { href: "/admin/settings", label: "تنظیمات برند و لینک‌ها", icon: Settings },
];

export function AdminShell({ brandName, unreadCount, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { showToast } = useToast();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [loggingOut, setLoggingOut] = React.useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      showToast("با موفقیت خارج شدید.", "success");
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const renderLinks = () => (
    <nav className="space-y-1.5" aria-label="منوی پنل مدیریت">
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        const active = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
              active
                ? "bg-[#D95D39]/12 text-[#B84321] border border-[#D95D39]/30"
                : "text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF8F5] border border-transparent"
            }`}
          >
            <span className="flex items-center gap-3">
              <Icon className={`h-4 w-4 ${active ? "text-[#D95D39]" : "text-[#78716C]"}`} />
              <span>{item.label}</span>
            </span>
            {item.showBadge && unreadCount > 0 && (
              <span className="rounded-full bg-[#D95D39] px-2 py-0.5 text-[11px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-68 lg:flex-col lg:fixed lg:inset-y-0 lg:right-0 bg-white border-l border-[#E7E1D8] p-5">
        <div className="pb-5 mb-5 border-b border-[#E7E1D8]">
          <div className="text-base font-extrabold text-[#1C1917]">{brandName}</div>
          <div className="text-xs text-[#78716C] mt-0.5">پنل مدیریت وب‌سایت</div>
        </div>

        <div className="flex-1 overflow-y-auto">{renderLinks()}</div>

        <div className="pt-4 mt-4 border-t border-[#E7E1D8] space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1C1917] hover:bg-[#FAF8F5] transition-colors"
          >
            <ExternalLink className="h-4 w-4 text-[#D95D39]" />
            <span>مشاهده سایت عمومی</span>
          </Link>
          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>{loggingOut ? "در حال خروج..." : "خروج از حساب"}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header + Drawer */}
      <div className="flex-1 lg:pr-68 flex flex-col min-w-0">
        <header className="lg:hidden sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-lg border-b border-[#E7E1D8] px-4 flex items-center justify-between">
          <div className="font-extrabold text-sm text-[#1C1917]">پنل مدیریت {brandName}</div>
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="h-9 w-9 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] flex items-center justify-center text-[#1C1917] cursor-pointer"
            aria-label="منو"
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 top-16 z-40 bg-black/40 backdrop-blur-sm">
            <div className="w-72 max-w-[85vw] h-full bg-white border-l border-[#E7E1D8] p-5 flex flex-col justify-between">
              <div>{renderLinks()}</div>
              <div className="pt-4 border-t border-[#E7E1D8] space-y-2">
                <Link
                  href="/"
                  target="_blank"
                  className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1C1917] hover:bg-[#FAF8F5]"
                >
                  <ExternalLink className="h-4 w-4 text-[#D95D39]" />
                  <span>مشاهده سایت عمومی</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-50 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>خروج از حساب</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
