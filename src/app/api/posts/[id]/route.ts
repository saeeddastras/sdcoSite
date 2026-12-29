import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { postSchema } from "@/lib/validators";
import { requireApiAuth, parseNumericId, handleApiError } from "@/lib/api-helpers";
import { updatePost, deletePost } from "@/services/post.service";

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
    const parsed = postSchema.parse(body);
    const updated = await updatePost(id, parsed);

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${updated.slug}`);
    revalidatePath("/sitemap.xml");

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

    await deletePost(id);
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
