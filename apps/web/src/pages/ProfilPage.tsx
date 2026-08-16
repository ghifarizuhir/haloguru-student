import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useProfile, useUpdateProfile } from "../hooks/useQueries";
import { AppShell } from "../components/layout/AppShell";
import { Spinner } from "../components/ui/Spinner";

export function ProfilPage() {
  const navigate = useNavigate();
  const { data, isLoading } = useProfile();
  const update = useUpdateProfile();
  const [nama, setNama] = useState("");
  const [tersimpan, setTersimpan] = useState(false);

  async function handleSimpan(e: FormEvent) {
    e.preventDefault();
    if (!nama.trim()) return;
    try {
      await update.mutateAsync({ nama: nama.trim() });
      setTersimpan(true);
    } catch {
      // banner from update.error below
    }
  }

  async function handleKeluar() {
    try {
      await supabase.auth.signOut();
    } finally {
      navigate("/login");
    }
  }

  return (
    <AppShell title="Profil">
      {isLoading && <Spinner />}
      {data && (
        <>
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent font-reading text-2xl font-semibold text-white shadow-sticker">
              {(data.nama || "S").slice(0, 1).toUpperCase()}
            </div>
            <p className="font-ui text-lg font-extrabold">{data.nama}</p>
            <p className="text-xs font-semibold text-ink-soft">
              Siswa haloguru
            </p>
          </div>

          <form onSubmit={handleSimpan} className="flex flex-col gap-3">
            <label className="flex flex-col gap-1 text-sm font-semibold">
              Nama
              <input
                value={nama}
                onChange={(e) => {
                  setNama(e.target.value);
                  setTersimpan(false);
                }}
                placeholder={data.nama || "Nama kamu"}
                className="rounded-xl border border-line bg-white px-3 py-2.5 font-ui text-ink outline-none focus:border-accent"
              />
            </label>
            {tersimpan && (
              <p className="text-sm font-semibold text-teal">
                Profil tersimpan ✓
              </p>
            )}
            {update.error && (
              <p className="rounded-xl border border-accent/30 bg-accent/10 px-3 py-2 text-sm font-semibold text-accent-dark">
                Gagal menyimpan profil. Coba lagi.
              </p>
            )}
            <button
              type="submit"
              disabled={update.isPending || !nama.trim()}
              className="rounded-xl bg-accent py-3 font-ui font-extrabold text-white shadow-sticker transition-transform active:translate-y-0.5 disabled:opacity-60"
            >
              {update.isPending ? "Menyimpan..." : "Simpan"}
            </button>
          </form>

          <button
            onClick={handleKeluar}
            className="mt-6 w-full rounded-xl border border-line bg-white py-3 font-ui font-extrabold text-accent-dark shadow-sticker transition-transform active:translate-y-0.5"
          >
            Keluar
          </button>
        </>
      )}
    </AppShell>
  );
}
