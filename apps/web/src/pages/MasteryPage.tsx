import { useMastery } from "../hooks/useQueries";
import { AppShell } from "../components/layout/AppShell";
import { Spinner } from "../components/ui/Spinner";
import { MasteryRow } from "../components/mastery/MasteryRow";

export function MasteryPage() {
  const { data, isLoading, error } = useMastery();

  return (
    <AppShell title="Mastery">
      {isLoading && <Spinner />}
      {error && (
        <p className="text-sm font-medium text-accent-dark">
          Gagal memuat mastery.
        </p>
      )}
      {data && data.length === 0 && (
        <p className="py-16 text-center text-sm text-ink-soft">
          Belum ada data mastery. Kerjakan asesmen dulu, yuk!
        </p>
      )}
      {data && data.length > 0 && (
        <div>
          <p className="mb-4 text-sm font-semibold text-ink-soft">
            Ledger penguasaan materimu. Makin banyak hijau, makin jago!
          </p>
          {data.map((row) => (
            <MasteryRow key={row.materi_id} row={row} />
          ))}
        </div>
      )}
    </AppShell>
  );
}
