import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Card({ interactive = false, className = "", children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-white border border-[#E7DDD2] ${
        interactive
          ? "transition-all duration-200 hover:border-[#C24927]/45"
          : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
