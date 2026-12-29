import Link from "next/link";
import { FolderKanban, FileText, Inbox, ArrowLeft } from "lucide-react";
import { countProjects } from "@/services/project.service";
import { countPublishedPosts } from "@/services/post.service";
import { countUnreadInquiries, getInquiriesAdmin } from "@/services/inquiry.service";
import { getSiteSettings } from "@/services/settings.service";
import { formatPersianDate } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { QuickStatusWidget } from "@/components/admin/QuickStatusWidget";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [totalProjects, publishedPosts, unreadInquiries, recentInquiries, settings] =
    await Promise.all([
      countProjects(),
      countPublishedPosts(),
      countUnreadInquiries(),
      getInquiriesAdmin(5),
      getSiteSettings(),
    ]);

  const stats = [
    {
      label: "کل نمونه‌کارها",
      value: totalProjects,
      icon: FolderKanban,
      href: "/admin/projects",
      accent: "text-[#D95D39] bg-[#D95D39]/10 border-[#D95D39]/25",
    },
    {
      label: "مقالات منتشرشده",
      value: publishedPosts,
      icon: FileText,
      href: "/admin/posts",
      accent: "text-[#0F766E] bg-[#0F766E]/10 border-[#0F766E]/25",
    },
    {
      label: "درخواست‌های خوانده‌نشده",
      value: unreadInquiries,
      icon: Inbox,
      href: "/admin/inquiries",
      accent: "text-emerald-700 bg-emerald-50 border-emerald-200",
    },
  ];

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-extrabold text-[#1C1917]">داشبورد مدیریت</h1>
        <p className="text-sm text-[#57534E] mt-1">
          مدیریت کامل متن‌ها، نمونه‌کارها، مقالات و درخواست‌های کارفرمایان
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-2xl bg-white border border-[#E7E1D8] hover:border-[#D95D39]/45 p-5 flex items-center justify-between transition-colors shadow-sm"
            >
              <div>
                <div className="text-xs font-semibold text-[#57534E] mb-1.5">{stat.label}</div>
                <div className="text-3xl font-extrabold text-[#1C1917]">{stat.value}</div>
              </div>
              <span className={`h-11 w-11 rounded-xl border flex items-center justify-center ${stat.accent}`}>
                <Icon className="h-5 w-5" />
              </span>
            </Link>
          );
        })}
      </div>

      <QuickStatusWidget
        initialStatus={settings.availabilityStatus}
        initialAvailabilityText={settings.availabilityText}
        initialNowText={settings.nowText}
      />

      <div className="rounded-3xl bg-white border border-[#E7E1D8] overflow-hidden shadow-sm">
        <div className="p-5 border-b border-[#E7E1D8] flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[#1C1917]">آخرین درخواست‌های پروژه</h2>
          <Link
            href="/admin/inquiries"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#D95D39] hover:text-[#1C1917]"
          >
            <span>مشاهده همه</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentInquiries.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#78716C]">
            هنوز درخواستی ثبت نشده است.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead className="bg-[#FAF8F5] text-xs text-[#57534E] border-b border-[#E7E1D8]">
                <tr>
                  <th className="py-3 px-4 font-bold">نام</th>
                  <th className="py-3 px-4 font-bold">راه ارتباطی</th>
                  <th className="py-3 px-4 font-bold">نیاز پروژه</th>
                  <th className="py-3 px-4 font-bold">وضعیت</th>
                  <th className="py-3 px-4 font-bold">تاریخ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E1D8]">
                {recentInquiries.map((inq) => (
                  <tr key={inq.id} className="hover:bg-[#FAF8F5]">
                    <td className="py-3.5 px-4 font-bold text-[#1C1917]">
                      {!inq.isRead && (
                        <span className="inline-block h-2 w-2 rounded-full bg-[#D95D39] ml-2" />
                      )}
                      {inq.name}
                    </td>
                    <td className="py-3.5 px-4 text-[#57534E]" dir="ltr">
                      {inq.contactInfo}
                    </td>
                    <td className="py-3.5 px-4 text-[#57534E]">{inq.projectType}</td>
                    <td className="py-3.5 px-4">
                      <Badge
                        variant={
                          inq.status === "NEW"
                            ? "indigo"
                            : inq.status === "CONTACTED"
                            ? "emerald"
                            : "default"
                        }
                      >
                        {inq.status === "NEW"
                          ? "جدید"
                          : inq.status === "CONTACTED"
                          ? "تماس گرفته شده"
                          : "آرشیو"}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#78716C]">
                      {formatPersianDate(inq.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
