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
