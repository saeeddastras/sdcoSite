import { getAllFaqsAdmin } from "@/services/faq.service";
import { FaqManager } from "@/components/admin/FaqManager";

export const dynamic = "force-dynamic";

export default async function AdminFaqPage() {
  const faqs = await getAllFaqsAdmin();
  return <FaqManager initialFaqs={faqs} />;
}
