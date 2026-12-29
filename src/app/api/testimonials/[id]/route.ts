import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { testimonialSchema } from "@/lib/validators";
import { requireApiAuth, parseNumericId, handleApiError } from "@/lib/api-helpers";
import { updateTestimonial, deleteTestimonial } from "@/services/experience.service";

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
    const parsed = testimonialSchema.parse(body);
    const updated = await updateTestimonial(id, parsed);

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

    await deleteTestimonial(id);
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
