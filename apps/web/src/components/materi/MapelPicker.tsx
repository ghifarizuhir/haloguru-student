import { motion } from "motion/react";

export function MapelPicker({
  mapels,
  aktif,
  onPilih,
}: {
  mapels: string[];
  aktif: string | null;
  onPilih: (m: string | null) => void;
}) {
  const items = ["Semua", ...mapels];
  return (
    <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
      {items.map((m) => {
        const selected = m === "Semua" ? aktif === null : m === aktif;
        return (
          <button
            key={m}
            aria-pressed={selected}
            onClick={() => onPilih(m === "Semua" ? null : m)}
            className={`relative rounded-full px-4 py-1.5 text-sm font-bold transition-colors ${
              selected ? "text-white" : "bg-white border border-line text-ink"
            }`}
          >
            {selected && (
              <motion.span
                layoutId="mapel-chip"
                className="absolute inset-0 rounded-full bg-accent"
              />
            )}
            <span className="relative z-10">{m}</span>
          </button>
        );
      })}
    </div>
  );
}
