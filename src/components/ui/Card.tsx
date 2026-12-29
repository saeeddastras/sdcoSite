import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Card({ interactive = false, className = "", children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-white border border-[#E7E1D8] ${
        interactive
          ? "transition-all duration-200 hover:border-[#D95D39]/40 hover:shadow-[0_18px_40px_-18px_rgba(28,25,23,0.14)]"
          : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
