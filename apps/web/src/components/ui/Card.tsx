import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl border border-line bg-white/70 shadow-sticker ${onClick ? "cursor-pointer transition-transform active:translate-y-0.5" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
