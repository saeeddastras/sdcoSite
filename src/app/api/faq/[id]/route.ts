import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { faqSchema } from "@/lib/validators";
import { requireApiAuth, parseNumericId, handleApiError } from "@/lib/api-helpers";
import { updateFaq, deleteFaq } from "@/services/faq.service";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const unauthorized = await requireApiAuth();
  if (unauthorized) return unauthorized;

  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);
    if (!id) return NextResponse.json({ error: "شناسه نامعتبر است." }, { status: 400 });

    const body = await request.json();
    const parsed = faqSchema.parse(body);
    const updated = await updateFaq(id, parsed);
    revalidatePath("/");
    return NextResponse.json({ data: updated });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const unauthorized = await requireApiAuth();
  if (unauthorized) return unauthorized;

  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);
    if (!id) return NextResponse.json({ error: "شناسه نامعتبر است." }, { status: 400 });

    await deleteFaq(id);
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
