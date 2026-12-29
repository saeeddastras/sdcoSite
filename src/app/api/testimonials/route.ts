import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { testimonialSchema } from "@/lib/validators";
import { requireApiAuth, handleApiError } from "@/lib/api-helpers";
import {
  getAllTestimonialsAdmin,
  getPublishedTestimonials,
  createTestimonial,
} from "@/services/experience.service";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getAdminSession();
    const items = session ? await getAllTestimonialsAdmin() : await getPublishedTestimonials();
    return NextResponse.json({ data: items });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  const unauthorized = await requireApiAuth();
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();
    const parsed = testimonialSchema.parse(body);
    const created = await createTestimonial(parsed);

    revalidatePath("/");
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
