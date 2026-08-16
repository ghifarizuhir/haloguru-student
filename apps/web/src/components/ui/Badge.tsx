import type { ReactNode } from "react";

export const BAND_TONE = {
  kuat: "bg-teal text-white",
  cukup: "bg-amber text-white",
  perlu_didalami: "bg-accent-dark text-white",
} as const;

export type Band = keyof typeof BAND_TONE;

export function Badge({
  children,
  tone = "accent",
  className = "",
}: {
  children: ReactNode;
  tone?: Band | "accent" | "ink" | "paper";
  className?: string;
}) {
  const toneClass =
    tone === "accent"
      ? "bg-accent text-white"
      : tone === "ink"
        ? "bg-ink text-paper"
        : tone === "paper"
          ? "bg-paper-2 text-ink border border-line"
          : BAND_TONE[tone];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
