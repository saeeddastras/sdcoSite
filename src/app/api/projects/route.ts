import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { projectSchema } from "@/lib/validators";
import { requireApiAuth, handleApiError } from "@/lib/api-helpers";
import { getAllProjectsAdmin, getPublishedProjects, createProject } from "@/services/project.service";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getAdminSession();
    const projects = session ? await getAllProjectsAdmin() : await getPublishedProjects();
    return NextResponse.json({ data: projects });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  const unauthorized = await requireApiAuth();
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();
    const parsed = projectSchema.parse(body);
    const created = await createProject(parsed);

    revalidatePath("/");
    revalidatePath(`/portfolio/${created.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
