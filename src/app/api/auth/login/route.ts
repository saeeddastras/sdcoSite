import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validators";
import {
  verifyAdminCredentials,
  signAdminToken,
  setAdminSessionCookie,
} from "@/lib/auth";
import { handleApiError } from "@/lib/api-helpers";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.parse(body);

    if (!verifyAdminCredentials(parsed.email, parsed.password)) {
      return NextResponse.json(
        { error: "ایمیل یا رمز عبور اشتباه است." },
        { status: 401 }
      );
    }

    const token = await signAdminToken({ email: parsed.email, role: "admin" });
    await setAdminSessionCookie(token);

    return NextResponse.json({ ok: true, email: parsed.email });
  } catch (error) {
    return handleApiError(error);
  }
}
