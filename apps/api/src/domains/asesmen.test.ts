import { describe, expect, it } from "vitest";
import { gradeSubmission, assignQuestionNumbers } from "./asesmen.js";

const Q = {
  pilihan_ganda: {
    question_number: 1, jenis_soal: "pilihan_ganda",
    question_text: "P = ?", options: { A: "ρgh", B: "ρh" }, correct_answer: "A",
  },
  pgk: {
    question_number: 2, jenis_soal: "pilihan_ganda_kompleks",
    question_text: "Pernyataan BENAR:", options: { A: "x", B: "y", C: "z" },
    correct_answers: ["A", "B"],
  },
};

describe("gradeSubmission", () => {
  it("scores a correct MCQ", () => {
    const r = gradeSubmission([Q.pilihan_ganda], { "1": "A" });
    expect(r.score).toBe(1);
    expect(r.max_score).toBe(1);
  });

  it("scores an incorrect MCQ as 0", () => {
    const r = gradeSubmission([Q.pilihan_ganda], { "1": "B" });
    expect(r.score).toBe(0);
  });

  it("scores a missing answer as 0", () => {
    const r = gradeSubmission([Q.pilihan_ganda], {});
    expect(r.score).toBe(0);
  });

  it("scores a PGK with exact set match", () => {
    const r = gradeSubmission([Q.pgk], { "2": ["A", "B"] });
    expect(r.score).toBe(1);
  });

  it("scores a PGK with out-of-order set", () => {
    const r = gradeSubmission([Q.pgk], { "2": ["B", "A"] });
    expect(r.score).toBe(1);
  });

  it("scores a PGK missing one option as 0", () => {
    const r = gradeSubmission([Q.pgk], { "2": ["A"] });
    expect(r.score).toBe(0);
  });

  it("scores a PGK with comma-string answer", () => {
    const r = gradeSubmission([Q.pgk], { "2": "A,B" });
    expect(r.score).toBe(1);
  });

  it("scores a PGK with empty answer as 0", () => {
    const r = gradeSubmission([Q.pgk], {});
    expect(r.score).toBe(0);
  });

  it("scores a PGK with null answer as 0", () => {
    const r = gradeSubmission([Q.pgk], { "2": null });
    expect(r.score).toBe(0);
  });

  it("handles mixed question set", () => {
    const r = gradeSubmission([Q.pilihan_ganda, Q.pgk], { "1": "A", "2": ["A", "B"] });
    expect(r.score).toBe(2);
    expect(r.max_score).toBe(2);
  });
});

describe("assignQuestionNumbers", () => {
  it("assigns 1-based numbers to raw seed questions", () => {
    const raw = [
      { jenis_soal: "pilihan_ganda", question_text: "q1", options: {}, correct_answer: "A" },
      { jenis_soal: "pilihan_ganda", question_text: "q2", options: {}, correct_answer: "B" },
    ];
    const out = assignQuestionNumbers(raw);
    expect(out[0].question_number).toBe(1);
    expect(out[1].question_number).toBe(2);
  });
});
