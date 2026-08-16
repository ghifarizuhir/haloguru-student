import { describe, expect, it } from "vitest";
import {
  asesmenSubmitSchema,
  bahanAjarSchema,
  bankSoalQuestionSchema,
  coachMessageSchema,
  materiSchema,
  profileSchema,
  toPublicQuestion,
} from "./schemas.js";

describe("contracts schemas", () => {
  it("parses a materi row", () => {
    const row = {
      id: "m1",
      slug: "fisika-fluida-statis-dinamis-fase-f",
      mapel: "Fisika",
      fase: "Fase F",
      bab: "Fluida Statis dan Dinamis",
      urutan: 1,
      isi: "# Fluida",
      created_at: "2026-01-01T00:00:00Z",
    };
    expect(materiSchema.parse(row).mapel).toBe("Fisika");
    expect(materiSchema.parse(row).slug).toBe("fisika-fluida-statis-dinamis-fase-f");
  });

  it("parses a bahan ajar row", () => {
    const row = {
      id: "b1",
      materi_id: "m1",
      judul: "Efek Fotolistrik",
      urutan: 3,
      isi: "# Efek Fotolistrik",
      mapel: "Fisika",
      fase: "Fase F",
      created_at: "2026-01-01T00:00:00Z",
    };
    expect(bahanAjarSchema.parse(row).judul).toBe("Efek Fotolistrik");
  });

  it("parses a PGK question and strips keys in toPublicQuestion", () => {
    const q = {
      question_number: 1,
      jenis_soal: "pilihan_ganda_kompleks" as const,
      question_text: "Pernyataan yang BENAR...",
      options: { A: "x", B: "y", C: "z" },
      correct_answers: ["A", "B"],
      explanation: "A✓ B✓",
      level_bloom: "C1",
      difficulty: "Mudah",
    };
    const pub = toPublicQuestion(q);
    expect(pub.question_number).toBe(1);
    expect("correct_answers" in pub).toBe(false);
    expect("explanation" in pub).toBe(false);
    expect(pub.options).toEqual({ A: "x", B: "y", C: "z" });
  });

  it("parses a single-answer MCQ question", () => {
    const q = {
      question_number: 2,
      jenis_soal: "pilihan_ganda",
      question_text: "P = ?",
      options: { A: "ρgh", B: "ρh", C: "gh", D: "ρg" },
      correct_answer: "A",
      explanation: "P=ρgh",
    };
    expect(bankSoalQuestionSchema.parse(q).correct_answer).toBe("A");
  });

  it("accepts valid submit body", () => {
    const body = { answers: { "1": "A", "2": ["A", "B"] } };
    expect(asesmenSubmitSchema.parse(body).answers["1"]).toBe("A");
  });

  it("rejects submit body without answers", () => {
    expect(() => asesmenSubmitSchema.parse({})).toThrow();
  });

  it("parses a coach message body", () => {
    const body = { pertanyaan: "Kenapa elektron keluar?", materi_id: "m1", bahan_ajar_id: "b1" };
    expect(coachMessageSchema.parse(body).pertanyaan).toBe("Kenapa elektron keluar?");
  });

  it("parses coach message with percakapan_id", () => {
    const body = { pertanyaan: "Halo", percakapan_id: "pc-1" };
    expect(coachMessageSchema.parse(body).percakapan_id).toBe("pc-1");
  });

  it("parses profile", () => {
    expect(profileSchema.parse({ nama: "Dina" }).nama).toBe("Dina");
  });
});
