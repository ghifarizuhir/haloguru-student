import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import type { MasteryRow as Row } from "../../lib/api";
import { Badge } from "../ui/Badge";

const BAND_LABEL = {
  kuat: "Kuat",
  cukup: "Cukup",
  perlu_didalami: "Perlu didalami",
} as const;

export function MasteryRow({ row }: { row: Row }) {
  return (
    <div className="mb-3 rounded-2xl border border-line bg-white/70 p-3 shadow-sticker">
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <p className="truncate font-ui text-sm font-extrabold">{row.bab}</p>
          <p className="text-xs font-semibold text-ink-soft">
            {row.mapel} · {row.fase}
          </p>
        </div>
        <Badge tone={row.band}>{BAND_LABEL[row.band]}</Badge>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${row.persen_benar}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          role="progressbar"
          aria-valuenow={row.persen_benar}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Penguasaan ${row.bab}`}
          className={`h-full rounded-full ${
            row.band === "kuat"
              ? "bg-teal"
              : row.band === "cukup"
                ? "bg-amber"
                : "bg-accent"
          }`}
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-xs font-semibold text-ink-soft">
        <span>{row.persen_benar}%</span>
        <span className="flex items-center gap-1">
          {row.trend === "naik" && (
            <ArrowUpRight size={14} className="text-teal" />
          )}
          {row.trend === "turun" && (
            <ArrowDownRight size={14} className="text-accent-dark" />
          )}
          {row.trend === "stuck" && <Minus size={14} />}
          {row.trend === "naik"
            ? "Naik"
            : row.trend === "turun"
              ? "Turun"
              : "Stabil"}
        </span>
      </div>
    </div>
  );
}
