import { NextResponse } from "next/server";
import { publicTestimonialSchema } from "@/lib/validators";
import { handleApiError } from "@/lib/api-helpers";
import { createTestimonial } from "@/services/experience.service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (body && typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const parsed = publicTestimonialSchema.parse(body);
    const created = await createTestimonial({
      authorName: parsed.authorName,
      authorRole: parsed.authorRole,
      quote: parsed.quote,
      avatarUrl: "",
      published: false,
    });

    return NextResponse.json({ ok: true, data: { id: created.id } }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
