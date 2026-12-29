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
    "bg-[#C24927] text-white hover:bg-[#A93C1E] active:bg-[#933217] shadow-[0_10px_28px_-8px_rgba(194,73,39,0.42)] border border-[#A93C1E]/25",
  secondary:
    "bg-white text-[#1C1917] hover:bg-[#F3EFE8] border border-[#E7E1D8] hover:border-[#D6CFC4]",
  ghost:
    "bg-transparent text-[#57534E] hover:text-[#1C1917] hover:bg-[#F3EFE8] border border-transparent",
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
      className={`inline-flex items-center justify-center gap-2 font-bold transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84321] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}
