import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { ZodError } from "zod";

export async function requireApiAuth(): Promise<NextResponse | null> {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "دسترسی غیرمجاز. لطفاً دوباره وارد شوید." }, { status: 401 });
  }
  return null;
}

export function parseNumericId(raw: string): number | null {
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed <= 0 || String(parsed) !== raw) {
    return null;
  }
  return parsed;
}

export function handleApiError(error: unknown): NextResponse {
  if (error instanceof ZodError) {
    const firstMessage = error.errors[0]?.message || "داده‌های ورودی معتبر نیستند.";
    return NextResponse.json(
      { error: firstMessage, details: error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  if (typeof error === "object" && error !== null && "code" in error) {
    const prismaCode = (error as { code?: string }).code;
    if (prismaCode === "P2002") {
      return NextResponse.json(
        { error: "مقدار واردشده (مانند اسلاگ) تکراری است. لطفاً مقدار یکتا انتخاب کنید." },
        { status: 409 }
      );
    }
    if (prismaCode === "P2025") {
      return NextResponse.json({ error: "رکورد مورد نظر یافت نشد." }, { status: 404 });
    }
  }

  const message =
    error instanceof Error ? error.message : "خطای داخلی سرور رخ داد. اتصال دیتابیس را بررسی کنید.";
  return NextResponse.json({ error: message }, { status: 500 });
}
