import { NextResponse } from "next/server";
import { inquiryUpdateSchema } from "@/lib/validators";
import { requireApiAuth, parseNumericId, handleApiError } from "@/lib/api-helpers";
import { updateInquiry, deleteInquiry } from "@/services/inquiry.service";

export async function PATCH(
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
    const parsed = inquiryUpdateSchema.parse(body);
    const updated = await updateInquiry(id, parsed);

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

    await deleteInquiry(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
