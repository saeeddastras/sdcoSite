import * as React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#D13E24] text-white hover:bg-[#D13E24] active:bg-[#B8321B] border border-[#D13E24]/20",
  secondary:
    "bg-white text-[#111827] hover:bg-[#FAF6F0] border border-[#E7DDD2] hover:border-[#D6CFC4]",
  ghost:
    "bg-transparent text-[#4B5563] hover:text-[#111827] hover:bg-[#F6EFE6] border border-transparent",
  danger:
    "bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 min-h-[44px] text-xs rounded-xl",
  md: "px-5 py-2.5 min-h-[44px] text-sm rounded-xl",
  lg: "px-6 py-3 min-h-[48px] text-sm sm:text-base rounded-2xl",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 font-bold transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E54D32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0] ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}
