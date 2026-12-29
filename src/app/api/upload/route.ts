import { NextResponse } from "next/server";
import { requireApiAuth, handleApiError } from "@/lib/api-helpers";
import { saveUploadedFile } from "@/lib/upload";

export async function POST(request: Request) {
  const unauthorized = await requireApiAuth();
  if (unauthorized) return unauthorized;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "فایلی برای آپلود انتخاب نشده است." }, { status: 400 });
    }

    const result = await saveUploadedFile(file);
    return NextResponse.json({ url: result.url, filename: result.filename, size: result.size }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
