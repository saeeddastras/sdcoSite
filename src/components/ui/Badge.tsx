import * as React from "react";

type BadgeVariant = "default" | "indigo" | "cyan" | "emerald" | "amber" | "red";

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-[#F3EFE8] text-[#57534E] border-[#E7E1D8]",
  indigo: "bg-[#D95D39]/12 text-[#9A3412] border-[#D95D39]/25",
  cyan: "bg-[#0F766E]/10 text-[#0F766E] border-[#0F766E]/25",
  emerald: "bg-emerald-50 text-emerald-800 border-emerald-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  red: "bg-rose-50 text-rose-800 border-rose-200",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "default",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
