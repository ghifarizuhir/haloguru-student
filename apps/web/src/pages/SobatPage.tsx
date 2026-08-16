import { useState, useRef, useEffect, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { SendHorizontal } from "lucide-react";
import { usePercakapan, useKirimPesan } from "../hooks/useQueries";
import { AppShell } from "../components/layout/AppShell";
import { Spinner } from "../components/ui/Spinner";
import { ChatBubble } from "../components/sobat/ChatBubble";
import { TypingDots } from "../components/sobat/TypingDots";

export function SobatPage() {
  const [params] = useSearchParams();
  const bahanId = params.get("bahan") ?? undefined;
  const { data: percakapan, isLoading } = usePercakapan();
  const kirim = useKirimPesan();
  const [input, setInput] = useState("");
  const [aktif, setAktif] = useState<string | null>(null);
  const [lokal, setLokal] = useState<
    { peran: "siswa" | "sobat"; isi: string }[]
  >([]);
  const [sync, setSync] = useState<{
    id: string;
    pertanyaan: string;
    reply: string;
  } | null>(null); // exchange already persisted in the refetched percakapan
  const [mengetik, setMengetik] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (percakapan && percakapan.length > 0 && aktif === null) {
      setAktif(percakapan[0].id);
    }
  }, [percakapan, aktif]);

  // Once the refetched conversation contains the pending exchange, lokal is
  // redundant — clear it so messages don't render twice.
  useEffect(() => {
    if (!sync) return;
    const conv = (percakapan ?? []).find((p) => p.id === sync.id);
    const last = conv?.pesan.slice(-2);
    if (
      last?.length === 2 &&
      last[0].peran === "siswa" &&
      last[0].isi === sync.pertanyaan &&
      last[1].peran === "sobat" &&
      last[1].isi === sync.reply
    ) {
      if (lokal.length <= 2) {
        setLokal([]);
        setSync(null);
      }
    }
  }, [percakapan, sync, lokal]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lokal, mengetik]);

  const pesanAktif = aktif
    ? (percakapan ?? []).find((p) => p.id === aktif)
    : undefined;

  async function handleKirim(e: FormEvent) {
    e.preventDefault();
    const pertanyaan = input.trim();
    if (!pertanyaan) return;
    setInput("");
    setLokal((l) => [...l, { peran: "siswa", isi: pertanyaan }]);
    setMengetik(true);
    try {
      const res = await kirim.mutateAsync({
        pertanyaan,
        bahan_ajar_id: bahanId,
        percakapan_id: aktif ?? undefined,
      });
      setAktif(res.percakapan_id);
      setLokal((l) => [...l, { peran: "sobat", isi: res.reply }]);
      setSync({ id: res.percakapan_id, pertanyaan, reply: res.reply });
    } catch {
      setLokal((l) => [
        ...l,
        { peran: "sobat", isi: "Sobat belum bisa menjawab. Coba lagi ya." },
      ]);
    } finally {
      setMengetik(false);
    }
  }

  const riwayat = aktif ? (pesanAktif?.pesan ?? []) : [];

  return (
    <AppShell title="Sobat">
      {isLoading && <Spinner />}
      {!isLoading &&
        percakapan &&
        percakapan.length === 0 &&
        !aktif &&
        lokal.length === 0 && (
          <div className="py-10 text-center">
            <p className="text-3xl">🧑‍🏫</p>
            <p className="mt-2 font-ui font-extrabold">Halo! Aku Sobat.</p>
            <p className="mt-1 text-sm text-ink-soft">
              Tanya apa saja tentang materimu — aku jelasin pelan-pelan.
            </p>
          </div>
        )}

      <div className="flex flex-col gap-2.5">
        {riwayat.map((m, i) => (
          <ChatBubble key={i} peran={m.peran} isi={m.isi} />
        ))}
        {lokal.map((m, i) => (
          <ChatBubble key={`l-${i}`} peran={m.peran} isi={m.isi} />
        ))}
        {mengetik && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="rounded-2xl rounded-tl-sm border border-line bg-white px-3">
              <TypingDots />
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleKirim}
        className="fixed inset-x-0 bottom-14 z-10 mx-auto flex max-w-md items-center gap-2 border-t border-line bg-paper px-4 py-2.5"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tanya apa saja..."
          className="flex-1 rounded-xl border border-line bg-white px-3 py-2.5 font-ui text-sm outline-none focus:border-accent"
        />
        <button
          type="submit"
          aria-label="Kirim"
          disabled={kirim.isPending || !input.trim()}
          className="rounded-xl bg-accent p-2.5 text-white shadow-sticker transition-transform active:translate-y-0.5 disabled:opacity-50"
        >
          <SendHorizontal size={18} />
        </button>
      </form>
    </AppShell>
  );
}
