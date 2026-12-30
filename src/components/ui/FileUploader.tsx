"use client";

import * as React from "react";
import { Upload, FileText, Trash2, Loader2, Image as ImageIcon } from "lucide-react";
import { useToast } from "./Toast";

interface FileUploaderProps {
  label: string;
  accept?: string;
  value?: string;
  onChange?: (url: string) => void;
  multiple?: false;
  hint?: string;
}

interface MultiFileUploaderProps {
  label: string;
  accept?: string;
  values: string[];
  onChangeMultiple: (urls: string[]) => void;
  multiple: true;
  hint?: string;
}

export function FileUploader(props: FileUploaderProps | MultiFileUploaderProps) {
  const { showToast } = useToast();
  const [uploading, setUploading] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const uploadSingleFile = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "خطا در آپلود فایل");
    }
    return data.url as string;
  };

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    try {
      if (props.multiple) {
        const uploadedUrls: string[] = [];
        for (const file of Array.from(fileList)) {
          const url = await uploadSingleFile(file);
          if (url) uploadedUrls.push(url);
        }
        props.onChangeMultiple([...props.values, ...uploadedUrls]);
        showToast(`${uploadedUrls.length} فایل با موفقیت آپلود شد.`, "success");
      } else {
        const url = await uploadSingleFile(fileList[0]);
        if (url && props.onChange) {
          props.onChange(url);
          showToast("فایل با موفقیت آپلود شد.", "success");
        }
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "خطا در آپلود فایل", "error");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const isPdf = (url: string) => url.toLowerCase().endsWith(".pdf");

  return (
    <div className="space-y-2.5">
      <label className="block text-xs font-bold text-[#111827]">{props.label}</label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          void handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed p-5 text-center transition-colors cursor-pointer ${
          isDragging
            ? "border-[#E54D32] bg-[#E54D32]/5"
            : "border-[#D6CFC4] bg-[#FAF6F0] hover:border-[#E54D32]/60 hover:bg-white"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={props.accept || "image/jpeg,image/png,image/webp"}
          multiple={Boolean(props.multiple)}
          onChange={(e) => void handleFiles(e.target.files)}
          className="hidden"
        />
        {uploading ? (
          <Loader2 className="h-6 w-6 animate-spin text-[#E54D32]" />
        ) : (
          <Upload className="h-6 w-6 text-[#6B7280]" />
        )}
        <p className="text-xs font-semibold text-[#111827]">
          {uploading
            ? "در حال آپلود..."
            : "فایل را اینجا بکشید یا برای انتخاب کلیک کنید"}
        </p>
        {props.hint && <p className="text-[11px] text-[#6B7280]">{props.hint}</p>}
      </div>

      {!props.multiple && props.value && (
        <div className="flex items-center justify-between gap-3 rounded-xl bg-white border border-[#E7DDD2] p-2.5">
          <div className="flex items-center gap-3 min-w-0">
            {isPdf(props.value) ? (
              <div className="h-11 w-11 rounded-lg bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0">
                <FileText className="h-5 w-5 text-rose-600" />
              </div>
            ) : (
              <img
                src={props.value}
                alt="پیش‌نمایش"
                className="h-11 w-16 rounded-lg object-cover border border-[#E7DDD2] shrink-0"
              />
            )}
            <span dir="ltr" className="text-xs text-[#4B5563] truncate">
              {props.value}
            </span>
          </div>
          {props.onChange && (
            <button
              type="button"
              onClick={() => props.onChange?.("")}
              className="p-1.5 rounded-lg text-[#6B7280] hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
              title="حذف فایل"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {props.multiple && props.values.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {props.values.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              className="group relative rounded-xl overflow-hidden border border-[#E7DDD2] bg-white aspect-[4/3]"
            >
              {isPdf(url) ? (
                <div className="h-full w-full flex items-center justify-center">
                  <ImageIcon className="h-6 w-6 text-[#6B7280]" />
                </div>
              ) : (
                <img src={url} alt={`تصویر ${idx + 1}`} className="h-full w-full object-cover" />
              )}
              <button
                type="button"
                onClick={() =>
                  props.onChangeMultiple(props.values.filter((_, i) => i !== idx))
                }
                className="absolute top-1.5 left-1.5 rounded-lg bg-white/90 p-1 text-rose-600 hover:bg-rose-600 hover:text-white cursor-pointer shadow"
                title="حذف تصویر"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
