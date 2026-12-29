import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { experienceSchema } from "@/lib/validators";
import { requireApiAuth, handleApiError } from "@/lib/api-helpers";
import { getExperiences, createExperience } from "@/services/experience.service";

export async function GET() {
  try {
    const items = await getExperiences();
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
    const parsed = experienceSchema.parse(body);
    const created = await createExperience(parsed);

    revalidatePath("/");
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
