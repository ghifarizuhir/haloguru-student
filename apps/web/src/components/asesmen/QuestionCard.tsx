import { useState } from "react";
import type { PublicQuestion } from "../../lib/api";
import { Card } from "../ui/Card";

export function QuestionCard({
  question,
  onAnswer,
  value,
}: {
  question: PublicQuestion;
  onAnswer: (v: string | string[]) => void;
  value: string | string[] | undefined;
}) {
  const isPgk = question.jenis_soal === "pilihan_ganda_kompleks";
  const [pgkSet, setPgkSet] = useState<string[]>(Array.isArray(value) ? value : []);

  function togglePgk(opt: string) {
    const next = pgkSet.includes(opt)
      ? pgkSet.filter((o) => o !== opt)
      : [...pgkSet, opt];
    setPgkSet(next);
    onAnswer(next);
  }

  return (
    <Card className="mb-4 p-4">
      <p className="mb-3 font-ui text-sm font-extrabold">
        <span className="mr-2 text-accent">{question.question_number}.</span>
        {question.question_text}
      </p>
      {isPgk && <p className="mb-2 text-xs font-semibold text-ink-soft">Pilih semua yang benar</p>}
      <div className="flex flex-col gap-2">
        {Object.entries(question.options ?? {}).map(([key, label]) => {
          const selected = isPgk ? pgkSet.includes(key) : value === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={selected}
              onClick={() => (isPgk ? togglePgk(key) : onAnswer(key))}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                selected
                  ? "border-accent bg-accent/10 text-accent-dark"
                  : "border-line bg-white text-ink"
              }`}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-line text-xs font-extrabold">
                {selected ? "✓" : key}
              </span>
              {label}
            </button>
          );
        })}
      </div>
    </Card>
  );
}
