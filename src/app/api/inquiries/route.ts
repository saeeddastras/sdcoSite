import { NextResponse } from "next/server";
import { inquiryCreateSchema } from "@/lib/validators";
import { requireApiAuth, handleApiError } from "@/lib/api-helpers";
import { createInquiry, getInquiriesAdmin } from "@/services/inquiry.service";

export async function GET() {
  const unauthorized = await requireApiAuth();
  if (unauthorized) return unauthorized;

  try {
    const inquiries = await getInquiriesAdmin();
    return NextResponse.json({ data: inquiries });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Silent honeypot protection
    if (body && typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }
    const parsed = inquiryCreateSchema.parse(body);
    const created = await createInquiry(parsed);
    return NextResponse.json({ ok: true, data: { id: created.id } }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
