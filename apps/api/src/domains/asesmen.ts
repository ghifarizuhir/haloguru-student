import type { SupabaseClient } from "@supabase/supabase-js";
import { AppError } from "../infrastructure/errors.js";
import { toPublicQuestion, type BankSoalQuestion } from "@haloguru-student/contracts";
import { buildMasterySnapshot } from "./mastery.js";

export interface GradeResult {
  score: number;
  max_score: number;
}

function isMcq(q: any): boolean {
  return q && typeof q.options === "object" && typeof q.correct_answer === "string";
}

/** PGK: multi-answer complex MCQ (correct_answers: string[]). */
function isPgk(q: any): boolean {
  return q && Array.isArray(q.correct_answers);
}

function parseOptionSet(given: unknown): Set<string> {
  if (Array.isArray(given)) {
    return new Set(given.map((s) => String(s).trim()).filter((s) => s.length > 0));
  }
  if (typeof given !== "string") return new Set();
  return new Set(
    given.split(",").map((s) => s.trim()).filter((s) => s.length > 0),
  );
}

function setsEqual(a: Set<string>, b: Set<string>): boolean {
  if (a.size !== b.size) return false;
  for (const v of a) if (!b.has(v)) return false;
  return true;
}

export function objectiveScore(questions: any[], answers: Record<string, unknown>): number {
  let score = 0;
  for (const q of questions) {
    const given = answers[String(q.question_number)];
    if (isMcq(q)) {
      if (typeof given === "string" && given.trim() === String(q.correct_answer ?? "").trim()) score += 1;
    } else if (isPgk(q)) {
      const givenSet = parseOptionSet(given);
      const correctSet = new Set<string>(
        (q.correct_answers as unknown[]).map((s) => String(s ?? "").trim()).filter((s) => s.length > 0),
      );
      if (givenSet.size > 0 && setsEqual(givenSet, correctSet)) score += 1;
    }
  }
  return score;
}

/** Score a submission. All seed questions are MCQ or PGK — max = question count. */
export function gradeSubmission(questions: any[], answers: Record<string, unknown>): GradeResult {
  return {
    score: objectiveScore(questions, answers),
    max_score: questions.length,
  };
}

/** Seed bank_soal JSON has no question_number — assign 1-based indexes at serve time. */
export function assignQuestionNumbers(questions: any[]): any[] {
  return (Array.isArray(questions) ? questions : []).map((q, i) => ({
    ...q,
    question_number: i + 1,
  }));
}

/** Serve an asesmen: read bank_soal via service (keys live there), strip keys. */
export async function serveAsesmen(service: SupabaseClient, materiId: string, userId: string) {
  const { data, error } = await service
    .from("bank_soal")
    .select("topik, soal")
    .eq("materi_id", materiId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data || !Array.isArray(data.soal) || data.soal.length === 0) {
    throw new AppError(404, "Asesmen belum tersedia.");
  }
  // anti-duplikat: 409 bila sudah pernah dikerjakan
  const { data: existing, error: dupErr } = await service
    .from("asesmen_taken")
    .select("id")
    .eq("user_id", userId)
    .eq("materi_id", materiId)
    .maybeSingle();
  if (dupErr) throw new Error(dupErr.message);
  if (existing) throw new AppError(409, "Asesmen sudah dikerjakan.");
  const numbered = assignQuestionNumbers(data.soal as BankSoalQuestion[]);
  const questions = numbered.map((q) => toPublicQuestion(q as BankSoalQuestion));
  return { topik: data.topik, questions };
}

/** Submit: grade server-side, insert taken row + mastery snapshot. All writes via
 *  service (RLS has no INSERT policies on these tables — anti-forge). */
export async function submitAsesmen(
  service: SupabaseClient,
  userId: string,
  materiId: string,
  answers: Record<string, unknown>,
) {
  const { data, error } = await service
    .from("bank_soal")
    .select("soal")
    .eq("materi_id", materiId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data || !Array.isArray(data.soal) || data.soal.length === 0) {
    throw new AppError(404, "Asesmen belum tersedia.");
  }
  const numbered = assignQuestionNumbers(data.soal);
  const grade = gradeSubmission(numbered, answers);

  const { data: inserted, error: insErr } = await service
    .from("asesmen_taken")
    .insert({
      user_id: userId,
      materi_id: materiId,
      skor: grade.score,
      max_skor: grade.max_score,
      jawaban: answers,
    })
    .select("id")
    .single();
  if (insErr) {
    if ((insErr as any).code === "23505") {
      throw new AppError(409, "Asesmen sudah dikerjakan.");
    }
    throw new Error(insErr.message);
  }

  await buildMasterySnapshot(service, userId, materiId, grade.score, grade.max_score);

  return { submission_id: inserted.id, score: grade.score, max_score: grade.max_score };
}
