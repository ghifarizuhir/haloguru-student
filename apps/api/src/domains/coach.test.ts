import { describe, expect, it, vi } from "vitest";
import { buildCoachContext, coachReply } from "./coach.js";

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
  it("builds scoped prompt and returns reply + tokens", async () => {
    const provider = {
      chat: vi.fn().mockResolvedValue({ reply: "Jawaban dari konteks", tokens: 33 }),
    };
    const out = await coachReply(provider as any, {
      pertanyaan: "Kenapa elektron keluar?",
      konteks: { label: "Efek Fotolistrik", content: "Efek fotolistrik adalah..." },
    });
    expect(out.reply).toBe("Jawaban dari konteks");
    expect(out.tokens).toBe(33);
    const input = (provider.chat as any).mock.calls[0][0];
    expect(input.system).toContain("Sobat");
    expect(input.prompt).toContain("Efek Fotolistrik");
    expect(input.prompt).toContain("Kenapa elektron keluar?");
  });

  it("includes riwayat in the prompt", async () => {
    const provider = {
      chat: vi.fn().mockResolvedValue({ reply: "ok", tokens: 1 }),
    };
    await coachReply(provider as any, {
      pertanyaan: "lanjut",
      konteks: { label: "X", content: "konten" },
      riwayat: [
        { peran: "siswa", isi: "halo" },
        { peran: "sobat", isi: "hai" },
      ],
    });
    const input = (provider.chat as any).mock.calls[0][0];
    expect(input.prompt).toContain("Siswa: halo");
    expect(input.prompt).toContain("Sobat: hai");
  });

  it("binds riwayat size to the last 10 messages", async () => {
    const provider = {
      chat: vi.fn().mockResolvedValue({ reply: "ok", tokens: 1 }),
    };
    const riwayat = Array.from({ length: 12 }, (_, i) => ({
      peran: (i % 2 === 0 ? "siswa" : "sobat") as "siswa" | "sobat",
      isi: `pesan ${i}`,
    }));
    await coachReply(provider as any, {
      pertanyaan: "lanjut",
      konteks: { label: "X", content: "konten" },
      riwayat,
    });
    const input = (provider.chat as any).mock.calls[0][0];
    expect(input.prompt).not.toMatch(/^Siswa: pesan 0$/m);
    expect(input.prompt).not.toMatch(/^Sobat: pesan 1$/m);
    expect(input.prompt).toMatch(/^Sobat: pesan 11$/m);
  });
});
