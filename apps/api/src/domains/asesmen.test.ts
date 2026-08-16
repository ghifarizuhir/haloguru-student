import { describe, expect, it, vi } from "vitest";
import { assignQuestionNumbers, gradeSubmission, serveAsesmen, submitAsesmen } from "./asesmen.js";
import { bandForPct, buildMasterySnapshot, listMastery } from "./mastery.js";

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

type MockResult = { data: unknown; error: unknown };

/** Chainable + awaitable query-builder mock (same pattern as materi.test.ts).
 *  Every awaited terminal (maybeSingle/single/builder.then) consumes one queued result. */
function svcClient(results: MockResult[] = []) {
  const queue: MockResult[] = [...results, { data: null, error: null }];
  const builder: any = {
    select: vi.fn(() => builder),
    eq: vi.fn(() => builder),
    order: vi.fn(() => builder),
    insert: vi.fn(() => builder),
    maybeSingle: vi.fn(async () => queue.shift() ?? { data: null, error: null }),
    single: vi.fn(async () => queue.shift() ?? { data: null, error: null }),
    then: (resolve: (r: MockResult) => void) =>
      resolve(queue.shift() ?? { data: null, error: null }),
  };
  const from = vi.fn(() => builder);
  return { from } as any;
}

describe("serveAsesmen", () => {
  it("returns public questions without keys", async () => {
    const service = svcClient([
      {
        data: {
          topik: "Fluida",
          soal: [{ jenis_soal: "pilihan_ganda", question_text: "P=?", options: { A: "ρgh" }, correct_answer: "A", explanation: "x" }],
        },
        error: null,
      },
    ]);
    const out = await serveAsesmen(service, "m1", "user-1");
    expect(out.questions[0].question_number).toBe(1);
    expect("correct_answer" in out.questions[0]).toBe(false);
    expect("explanation" in out.questions[0]).toBe(false);
    expect(out.topik).toBe("Fluida");
  });

  it("throws 404 when no bank soal exists", async () => {
    const service = svcClient([{ data: [], error: null }]);
    await expect(serveAsesmen(service, "m1", "user-1")).rejects.toThrow("Asesmen belum tersedia.");
  });

  it("throws 404 when soal array empty", async () => {
    const service = svcClient([{ data: { topik: "F", soal: [] }, error: null }]);
    await expect(serveAsesmen(service, "m1", "user-1")).rejects.toThrow("Asesmen belum tersedia.");
  });

  it("throws 409 when already taken", async () => {
    const service = svcClient([
      {
        data: {
          topik: "F",
          soal: [{ jenis_soal: "pilihan_ganda", question_text: "P=?", options: { A: "ρgh" }, correct_answer: "A" }],
        },
        error: null,
      },
      { data: { id: "taken-1" }, error: null },
    ]);
    await expect(serveAsesmen(service, "m1", "user-1")).rejects.toThrow("Asesmen sudah dikerjakan.");
  });
});

describe("submitAsesmen", () => {
  it("grades, inserts taken row, and builds mastery snapshot", async () => {
    const service = svcClient([
      {
        data: {
          topik: "F",
          soal: [{ jenis_soal: "pilihan_ganda", question_text: "P=?", options: { A: "ρgh" }, correct_answer: "A" }],
        },
        error: null,
      },
      { data: { id: "t-1" }, error: null },
      { data: [{ id: "s-1" }], error: null },
    ]);
    const from = service.from;
    const out = await submitAsesmen(service, "user-1", "m1", { "1": "A" });
    expect(out.score).toBe(1);
    expect(out.submission_id).toBe("t-1");
    expect(from("asesmen_taken").insert).toHaveBeenCalled();
    expect(from("mastery_snapshot").insert).toHaveBeenCalled();
  });

  it("throws 404 when bank soal missing", async () => {
    const service = svcClient([{ data: null, error: null }]);
    await expect(submitAsesmen(service, "u", "m1", {})).rejects.toThrow("Asesmen belum tersedia.");
  });

  it("maps unique violation 23505 to 409", async () => {
    const service = svcClient([
      {
        data: {
          topik: "F",
          soal: [{ jenis_soal: "pilihan_ganda", question_text: "P=?", options: { A: "ρgh" }, correct_answer: "A" }],
        },
        error: null,
      },
      { data: null, error: { code: "23505", message: "duplicate" } },
    ]);
    const from = service.from;
    await expect(submitAsesmen(service, "user-1", "m1", { "1": "A" })).rejects.toThrow(
      "Asesmen sudah dikerjakan.",
    );
    expect(from("asesmen_taken").insert).toHaveBeenCalledTimes(1);
  });
});
