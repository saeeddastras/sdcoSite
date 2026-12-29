import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getSiteSettings } from "@/services/settings.service";
import { countUnreadInquiries } from "@/services/inquiry.service";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [settings, unreadCount] = await Promise.all([
    getSiteSettings(),
    countUnreadInquiries(),
  ]);

  return (
    <AdminShell brandName={settings.brandName} unreadCount={unreadCount}>
      {children}
    </AdminShell>
  );
}
