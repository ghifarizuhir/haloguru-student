import { z } from "zod";

export const materiSchema = z.object({
  id: z.string(),
  slug: z.string(),
  mapel: z.string(),
  fase: z.string(),
  bab: z.string(),
  urutan: z.number().int().default(0),
  isi: z.string(),
  created_at: z.string(),
});

export const bahanAjarSchema = z.object({
  id: z.string(),
  materi_id: z.string(),
  judul: z.string(),
  urutan: z.number().int().default(0),
  isi: z.string(),
  mapel: z.string(),
  fase: z.string(),
  created_at: z.string(),
});

/** Per-question bank_soal entry as stored (WITH answer keys — server-side only). */
export const bankSoalQuestionSchema = z.object({
  question_number: z.number().int().optional(),
  jenis_soal: z.enum(["pilihan_ganda", "pilihan_ganda_kompleks", "isian", "esai"]),
  level_bloom: z.string().optional(),
  difficulty: z.string().optional(),
  question_text: z.string(),
  options: z.record(z.string(), z.string()).optional(),
  correct_answer: z.string().optional(),
  correct_answers: z.array(z.string()).optional(),
  answer_key: z.string().optional(),
  explanation: z.string().optional(),
});

export type BankSoalQuestion = z.infer<typeof bankSoalQuestionSchema>;

/** Student-safe shape: keys + explanation stripped. */
export function toPublicQuestion(q: BankSoalQuestion) {
  const { correct_answer, correct_answers, answer_key, explanation, ...pub } = q;
  return pub;
}

export const asesmenSubmitSchema = z.object({
  answers: z.record(z.string(), z.union([z.string(), z.array(z.string())])),
});

export const coachMessageSchema = z.object({
  pertanyaan: z.string().min(1).max(2000),
  materi_id: z.string().optional(),
  bahan_ajar_id: z.string().optional(),
  percakapan_id: z.string().optional(),
});

export const profileSchema = z.object({
  nama: z.string().min(1).max(100),
  avatar_url: z.string().url().optional().nullable(),
});
