import { beforeEach, describe, expect, it, vi } from "vitest";
import { buildCoachContext, coachReply } from "./coach.js";

const mocks = vi.hoisted(() => ({
  generateText: vi.fn(),
}));

vi.mock("ai", () => ({ generateText: mocks.generateText }));

function bahanClient(data: any) {
  const base = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    maybeSingle: vi.fn().mockResolvedValue({ data, error: null }),
  };
  const from = vi.fn().mockReturnValue(base);
  return { from } as any;
}

describe("buildCoachContext", () => {
  it("builds context from bahan ajar content", async () => {
    const client = bahanClient({
      judul: "Efek Fotolistrik", isi: "# Efek Fotolistrik\nKonten panjang...", materi_id: "m1",
    });
    const ctx = await buildCoachContext(client, "b1");
    expect(ctx.label).toBe("Efek Fotolistrik");
    expect(ctx.content).toContain("Efek Fotolistrik");
    expect(client.from).toHaveBeenCalledWith("bahan_ajar");
  });

  it("throws 404 when bahan not found", async () => {
    const client = bahanClient(null);
    await expect(buildCoachContext(client, "nope")).rejects.toThrow("Bahan ajar tidak ditemukan.");
  });

  it("truncates very long content", async () => {
    const client = bahanClient({ judul: "X", isi: "a".repeat(20000), materi_id: "m1" });
    const ctx = await buildCoachContext(client, "b1");
    expect(ctx.content.length).toBeLessThanOrEqual(12000);
  });
});

describe("coachReply", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("calls generateText with system, prompt, settings and returns trimmed reply + tokens", async () => {
    mocks.generateText.mockResolvedValue({ text: "  Halo, ayo belajar!  ", usage: { totalTokens: 12 } });
    const model = {};
    const out = await coachReply(model as any, {
      pertanyaan: "Apa itu foton?",
      konteks: { label: "Fisika", content: "Foton adalah partikel cahaya." },
      riwayat: [
        { peran: "siswa", isi: "Halo" },
        { peran: "sobat", isi: "Hai" },
      ],
    });
    expect(out).toEqual({ reply: "Halo, ayo belajar!", tokens: 12 });
    const args = mocks.generateText.mock.calls[0][0];
    expect(args.model).toBe(model);
    expect(args.instructions).toContain("Kamu adalah Sobat");
    expect(args.temperature).toBe(0.4);
    expect(args.maxOutputTokens).toBe(1024);
    expect(args.maxRetries).toBe(2);
    expect(args.prompt).toContain("Konteks materi: Fisika");
    expect(args.prompt).toContain("Foton adalah partikel cahaya.");
    expect(args.prompt).toContain("Riwayat percakapan:");
    expect(args.prompt).toContain("<<<Apa itu foton?>>>");
  });

  it("throws on empty reply", async () => {
    mocks.generateText.mockResolvedValue({ text: "   ", usage: { totalTokens: 3 } });
    await expect(
      coachReply({} as any, { pertanyaan: "x", konteks: { label: "", content: "" } }),
    ).rejects.toThrow("AI mengembalikan jawaban kosong.");
  });

  it("defaults tokens to 0 when usage is missing", async () => {
    mocks.generateText.mockResolvedValue({ text: "ok", usage: undefined });
    const out = await coachReply({} as any, { pertanyaan: "x", konteks: { label: "", content: "" } });
    expect(out.tokens).toBe(0);
  });

  it("binds riwayat to the last 10 messages", async () => {
    mocks.generateText.mockResolvedValue({ text: "ok", usage: { totalTokens: 1 } });
    const riwayat = Array.from({ length: 12 }, (_, i) => ({
      peran: (i % 2 === 0 ? "siswa" : "sobat") as "siswa" | "sobat",
      isi: `pesan ${i}`,
    }));
    await coachReply({} as any, {
      pertanyaan: "x",
      konteks: { label: "", content: "" },
      riwayat,
    });
    const prompt = mocks.generateText.mock.calls[0][0].prompt as string;
    expect(prompt).toContain("Riwayat percakapan:");
    expect(prompt).not.toMatch(/^Siswa: pesan 0$/m);
    expect(prompt).not.toMatch(/^Sobat: pesan 1$/m);
    expect(prompt).toContain("Siswa: pesan 10");
    expect(prompt).toContain("Sobat: pesan 11");
  });

  it("formats riwayat with Siswa/Sobat labels", async () => {
    mocks.generateText.mockResolvedValue({ text: "ok", usage: { totalTokens: 1 } });
    await coachReply({} as any, {
      pertanyaan: "x",
      konteks: { label: "", content: "" },
      riwayat: [
        { peran: "siswa", isi: "Halo" },
        { peran: "sobat", isi: "Hai" },
      ],
    });
    const prompt = mocks.generateText.mock.calls[0][0].prompt as string;
    expect(prompt).toContain("Siswa: Halo");
    expect(prompt).toContain("Sobat: Hai");
  });
});
