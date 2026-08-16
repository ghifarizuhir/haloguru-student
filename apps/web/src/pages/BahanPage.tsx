import { useParams, Link } from "react-router-dom";
import { useBahan } from "../hooks/useQueries";
import { AppShell } from "../components/layout/AppShell";
import { MarkdownView } from "../components/materi/MarkdownView";
import { Spinner } from "../components/ui/Spinner";

export function BahanPage() {
  const { bahanId = "" } = useParams();
  const { data, isLoading, error } = useBahan(bahanId);

  return (
    <AppShell
      title="Bahan Ajar"
      right={
        <Link
          to={`/sobat?bahan=${bahanId}`}
          className="rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-white shadow-sticker"
        >
          Tanya Sobat
        </Link>
      }
    >
      {isLoading && <Spinner />}
      {error && <p className="text-sm font-medium text-accent-dark">Gagal memuat bahan ajar.</p>}
      {data && (
        <>
          <h1 className="font-reading text-xl font-semibold">{data.judul}</h1>
          <p className="mb-4 mt-1 text-xs font-semibold text-ink-soft">
            {data.mapel} · {data.fase}
          </p>
          <MarkdownView content={data.isi} />
        </>
      )}
    </AppShell>
  );
}
