import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { projectSchema } from "@/lib/validators";
import { requireApiAuth, parseNumericId, handleApiError } from "@/lib/api-helpers";
import { updateProject, deleteProject } from "@/services/project.service";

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
    const parsed = projectSchema.parse(body);
    const updated = await updateProject(id, parsed);

    revalidatePath("/");
    revalidatePath(`/portfolio/${updated.slug}`);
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

    await deleteProject(id);
    revalidatePath("/");
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error);
  }
}
