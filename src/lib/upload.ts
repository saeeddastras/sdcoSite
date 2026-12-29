import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";

const ALLOWED_IMAGE_MIME: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const ALLOWED_PDF_MIME: Record<string, string> = {
  "application/pdf": ".pdf",
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB

export interface UploadResult {
  url: string;
  filename: string;
  mimeType: string;
  size: number;
}

export async function saveUploadedFile(file: File): Promise<UploadResult> {
  const mimeType = file.type;
  const isImage = Boolean(ALLOWED_IMAGE_MIME[mimeType]);
  const isPdf = Boolean(ALLOWED_PDF_MIME[mimeType]);

  if (!isImage && !isPdf) {
    throw new Error("فرمت فایل مجاز نیست. فقط تصاویر JPG، PNG، WebP و فایل PDF پشتیبانی می‌شود.");
  }

  const maxSize = isPdf ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
  if (file.size > maxSize) {
    throw new Error(
      isPdf ? "حجم فایل PDF نباید بیشتر از ۱۰ مگابایت باشد." : "حجم تصویر نباید بیشتر از ۵ مگابایت باشد."
    );
  }

  const ext = isImage ? ALLOWED_IMAGE_MIME[mimeType] : ALLOWED_PDF_MIME[mimeType];
  const baseName = path
    .basename(file.name, path.extname(file.name))
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "")
    .slice(0, 32);

  const uniqueToken = crypto.randomBytes(6).toString("hex");
  const safeName = `${Date.now()}-${baseName || "asset"}-${uniqueToken}${ext}`;

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });

  const targetPath = path.join(uploadDir, safeName);
  const resolvedDir = path.resolve(uploadDir);
  const resolvedTarget = path.resolve(targetPath);

  if (!resolvedTarget.startsWith(resolvedDir + path.sep)) {
    throw new Error("مسیر ذخیره‌سازی نامعتبر است.");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(resolvedTarget, buffer);

  return {
    url: `/uploads/${safeName}`,
    filename: safeName,
    mimeType,
    size: file.size,
  };
}
