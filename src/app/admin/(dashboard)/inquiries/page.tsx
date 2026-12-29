import { getInquiriesAdmin } from "@/services/inquiry.service";
import { InquiriesInbox } from "@/components/admin/InquiriesInbox";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const inquiries = await getInquiriesAdmin();
  return <InquiriesInbox initialInquiries={inquiries} />;
}
