import { useState } from "react";
import { motion } from "motion/react";
import { useMateri, useMapelList } from "../hooks/useQueries";
import { MapelPicker } from "../components/materi/MapelPicker";
import { MateriRow } from "../components/materi/MateriRow";
import { Spinner } from "../components/ui/Spinner";
import { AppShell } from "../components/layout/AppShell";

export function Beranda() {
  const [mapel, setMapel] = useState<string | null>(null);
  const mapels = useMapelList();
  const { data, isLoading, error } = useMateri(mapel ?? undefined);

  return (
    <AppShell title="Belajar">
      <MapelPicker mapels={mapels} aktif={mapel} onPilih={setMapel} />

      {isLoading && <Spinner />}
      {error && <p className="text-sm font-medium text-accent-dark">Gagal memuat materi.</p>}
      {data && data.length === 0 && (
        <p className="py-10 text-center text-sm text-ink-soft">Belum ada materi.</p>
      )}

      <div>
        {(data ?? []).map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <MateriRow materi={m} index={i} />
          </motion.div>
        ))}
      </div>
    </AppShell>
  );
}
