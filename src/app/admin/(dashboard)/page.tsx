import Link from "next/link";
import { FolderKanban, FileText, Inbox, ArrowLeft, Settings } from "lucide-react";
import { countProjects } from "@/services/project.service";
import { countPublishedPosts } from "@/services/post.service";
import { countUnreadInquiries, getInquiriesAdmin } from "@/services/inquiry.service";
import { formatPersianDate } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [totalProjects, publishedPosts, unreadInquiries, recentInquiries] =
    await Promise.all([
      countProjects(),
      countPublishedPosts(),
      countUnreadInquiries(),
      getInquiriesAdmin(5),
    ]);

  const stats = [
    {
      label: "کل نمونه‌کارها",
      value: totalProjects,
      icon: FolderKanban,
      href: "/admin/projects",
      accent: "text-[#C24927] bg-[#C24927]/10 border-[#C24927]/25",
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1C1917]">داشبورد مدیریت</h1>
          <p className="text-sm text-[#57534E] mt-1">
            مدیریت کامل متن‌ها، نمونه‌کارها، مقالات و درخواست‌های کارفرمایان
          </p>
        </div>
        <Link
          href="/admin/settings"
          className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#E7DDD2] hover:border-[#C24927]/45 px-4 py-2.5 min-h-[44px] text-xs font-bold text-[#1C1917] transition-colors"
        >
          <Settings className="h-4 w-4 text-[#C24927]" />
          <span>ویرایش متن‌ها و تنظیمات صفحه اول</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-2xl bg-white border border-[#E7DDD2] hover:border-[#C24927]/45 p-5 flex items-center justify-between transition-colors"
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

      <div className="rounded-3xl bg-white border border-[#E7DDD2] overflow-hidden">
        <div className="p-5 border-b border-[#E7DDD2] flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[#1C1917]">آخرین درخواست‌های پروژه</h2>
          <Link
            href="/admin/inquiries"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#B84321] hover:text-[#1C1917]"
          >
            <span>مشاهده همه</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentInquiries.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#57534E]">
            هنوز درخواستی ثبت نشده است.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead className="bg-[#FAF6F0] text-xs text-[#57534E] border-b border-[#E7DDD2]">
                <tr>
                  <th className="py-3 px-4 font-bold">نام</th>
                  <th className="py-3 px-4 font-bold">راه ارتباطی</th>
                  <th className="py-3 px-4 font-bold">نیاز پروژه</th>
                  <th className="py-3 px-4 font-bold">وضعیت</th>
                  <th className="py-3 px-4 font-bold">تاریخ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7DDD2]">
                {recentInquiries.map((inq) => (
                  <tr key={inq.id} className="hover:bg-[#FAF6F0]">
                    <td className="py-3.5 px-4 font-bold text-[#1C1917]">
                      {!inq.isRead && (
                        <span className="inline-block h-2 w-2 rounded-full bg-[#C24927] ml-2" />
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
                    <td className="py-3.5 px-4 text-xs text-[#57534E]">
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
