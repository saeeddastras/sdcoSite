import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireApiAuth, handleApiError } from "@/lib/api-helpers";
import { saveUploadedFile } from "@/lib/upload";
import { heroPortraitSchema } from "@/lib/validators";
import {
  getHeroPortraitConfig,
  updateHeroPortraitConfig,
} from "@/services/hero-portrait.service";

export async function GET() {
  try {
    const config = await getHeroPortraitConfig();
    return NextResponse.json({ data: config });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  const unauthorized = await requireApiAuth();
  if (unauthorized) return unauthorized;

  try {
    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file");
      const rawPosition = formData.get("objectPosition");
      const rawScale = formData.get("scale");

      let uploadedUrl: string | undefined;
      if (file instanceof File && file.size > 0) {
        const saved = await saveUploadedFile(file);
        uploadedUrl = saved.url;
      }

      const parsed = heroPortraitSchema.parse({
        imageUrl: uploadedUrl ?? (typeof formData.get("imageUrl") === "string" ? formData.get("imageUrl") : ""),
        objectPosition: typeof rawPosition === "string" && rawPosition.trim() ? rawPosition : "center top",
        scale: typeof rawScale === "string" && rawScale.trim() ? Number(rawScale) : 1.0,
      });

      const updated = await updateHeroPortraitConfig({
        ...(uploadedUrl ? { imageUrl: uploadedUrl } : parsed.imageUrl !== undefined ? { imageUrl: parsed.imageUrl } : {}),
        objectPosition: parsed.objectPosition,
        scale: parsed.scale,
      });

      revalidatePath("/");
      revalidatePath("/admin/portrait");
      revalidatePath("/admin/settings");
      return NextResponse.json({ data: updated }, { status: 201 });
    }

    const body = await request.json();
    const parsed = heroPortraitSchema.parse(body);
    const updated = await updateHeroPortraitConfig({
      imageUrl: parsed.imageUrl,
      objectPosition: parsed.objectPosition,
      scale: parsed.scale,
    });

    revalidatePath("/");
    revalidatePath("/admin/portrait");
    revalidatePath("/admin/settings");
    return NextResponse.json({ data: updated });
  } catch (error) {
    return handleApiError(error);
  }
}
