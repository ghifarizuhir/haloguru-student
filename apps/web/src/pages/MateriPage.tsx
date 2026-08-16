import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { FileText, PlayCircle } from "lucide-react";
import { useMateriDetail } from "../hooks/useQueries";
import { AppShell } from "../components/layout/AppShell";
import { Card } from "../components/ui/Card";
import { Spinner } from "../components/ui/Spinner";

export function MateriPage() {
  const { id = "" } = useParams();
  const { data, isLoading, error } = useMateriDetail(id);

  return (
    <AppShell title="Materi">
      {isLoading && <Spinner />}
      {error && <p className="text-sm font-medium text-accent-dark">Gagal memuat materi.</p>}
      {data && (
        <>
          <h1 className="font-reading text-2xl font-semibold">{data.materi.bab}</h1>
          <p className="mb-4 mt-1 text-sm font-semibold text-ink-soft">
            {data.materi.mapel} · {data.materi.fase}
          </p>

          {data.bahan.length === 0 && (
            <p className="py-8 text-center text-sm text-ink-soft">Belum ada bahan ajar untuk bab ini.</p>
          )}

          <div className="mb-5">
            {data.bahan.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <Link to={`/materi/${id}/bahan/${b.id}`} className="block">
                  <Card className="mb-2.5 flex items-center gap-3 p-3">
                    <span className="rounded-lg bg-paper-2 p-2 text-ink-soft">
                      <FileText size={18} />
                    </span>
                    <p className="flex-1 text-sm font-bold">{b.judul}</p>
                    <span className="text-ink-soft">›</span>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <Link
            to={`/asesmen/${id}`}
            className="flex items-center justify-center gap-2 rounded-xl bg-accent py-3 font-ui font-extrabold text-white shadow-sticker transition-transform active:translate-y-0.5"
          >
            <PlayCircle size={18} />
            Kerjakan Asesmen
          </Link>
        </>
      )}
    </AppShell>
  );
}
