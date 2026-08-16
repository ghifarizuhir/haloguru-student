import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "motion/react";
import { useAsesmen, useSubmitAsesmen } from "../hooks/useQueries";
import { AppShell } from "../components/layout/AppShell";
import { Spinner } from "../components/ui/Spinner";
import { QuestionCard } from "../components/asesmen/QuestionCard";

export function AsesmenPage() {
  const { materiId = "" } = useParams();
  const { data, isLoading, error } = useAsesmen(materiId);
  const submit = useSubmitAsesmen(materiId);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [result, setResult] = useState<{ score: number; max_score: number } | null>(null);

  if (!result && error && /sudah dikerjakan/i.test(error.message)) {
    return (
      <AppShell title="Asesmen">
        <div className="py-16 text-center">
          <p className="text-2xl">✅</p>
          <p className="mt-3 font-ui font-extrabold">Asesmen sudah dikerjakan</p>
          <p className="mt-1 text-sm text-ink-soft">Kamu sudah pernah mengerjakan bab ini.</p>
        </div>
      </AppShell>
    );
  }

  async function handleSubmit() {
    try {
      const res = await submit.mutateAsync(answers);
      setResult({ score: res.score, max_score: res.max_score });
    } catch {
      // error banner rendered from submit.error below
    }
  }

  if (result) {
    return (
      <AppShell title="Hasil">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-16 text-center"
        >
          <p className="font-reading text-4xl font-semibold text-accent">Nilai kamu</p>
          <p className="mt-4 font-reading text-5xl font-semibold">
            {result.score} <span className="text-2xl text-ink-soft">dari {result.max_score}</span>
          </p>
          <p className="mt-2 text-sm text-ink-soft">Cek halaman Mastery untuk lihat perkembanganmu!</p>
        </motion.div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Asesmen">
      {isLoading && <Spinner />}
      {error && <p className="text-sm font-medium text-accent-dark">Gagal memuat asesmen.</p>}
      {data && (
        <>
          <p className="mb-4 text-sm font-semibold text-ink-soft">{data.topik}</p>
          {data.questions.map((q) => (
            <QuestionCard
              key={q.question_number}
              question={q}
              value={answers[String(q.question_number)]}
              onAnswer={(v) => setAnswers((a) => ({ ...a, [String(q.question_number)]: v }))}
            />
          ))}
          {submit.error && (
            <p className="mb-3 rounded-xl border border-accent/30 bg-accent/10 px-3 py-2 text-sm font-semibold text-accent-dark">
              Gagal mengirim jawaban. Coba lagi.
            </p>
          )}
          <button
            onClick={handleSubmit}
            disabled={submit.isPending}
            className="mt-2 w-full rounded-xl bg-accent py-3 font-ui font-extrabold text-white shadow-sticker transition-transform active:translate-y-0.5 disabled:opacity-60"
          >
            {submit.isPending ? "Mengirim..." : "Kumpulkan"}
          </button>
        </>
      )}
    </AppShell>
  );
}
