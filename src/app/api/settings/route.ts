import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { siteSettingsSchema, quickStatusSchema } from "@/lib/validators";
import { requireApiAuth, handleApiError } from "@/lib/api-helpers";
import {
  getSiteSettings,
  updateSiteSettings,
  updateQuickStatus,
} from "@/services/settings.service";

export async function GET() {
  try {
    const settings = await getSiteSettings();
    return NextResponse.json({ data: settings });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: Request) {
  const unauthorized = await requireApiAuth();
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();
    const parsed = siteSettingsSchema.parse(body);
    const updated = await updateSiteSettings(parsed);

    revalidatePath("/");
    revalidatePath("/blog");
    return NextResponse.json({ data: updated });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request) {
  const unauthorized = await requireApiAuth();
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();
    const parsed = quickStatusSchema.parse(body);
    const updated = await updateQuickStatus(parsed);

    revalidatePath("/");
    return NextResponse.json({ data: updated });
  } catch (error) {
    return handleApiError(error);
  }
}
