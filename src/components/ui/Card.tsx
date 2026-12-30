import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Card({ interactive = false, className = "", children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-3xl bg-white border border-[#E7DDD2] shadow-[0_8px_30px_rgba(0,0,0,0.03)] ${
        interactive
          ? "transition-all duration-200 hover:border-[#E54D32]/40"
          : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
