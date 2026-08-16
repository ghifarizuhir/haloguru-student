import { describe, expect, it, vi, beforeEach } from "vitest";
import {
  fetchMateri,
  fetchMateriDetail,
  fetchBahan,
  fetchMastery,
  fetchHistory,
  fetchAsesmen,
  submitAsesmen,
  updateProfile,
  kirimPesan,
} from "./api";

vi.mock("./apiFetch", () => ({
  apiFetch: vi.fn(),
  parseError: async (res: Response) => {
    const body = await res.json().catch(() => ({}));
    throw new Error((body as any)?.error ?? "Terjadi kesalahan.");
  },
}));

import { apiFetch } from "./apiFetch";

beforeEach(() => vi.clearAllMocks());

describe("api client", () => {
  it("fetchMateri builds query string and unwraps data", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ data: [{ id: "m1" }] }) });
    const rows = await fetchMateri({ mapel: "Fisika" });
    expect(rows).toEqual([{ id: "m1" }]);
    const [url] = (apiFetch as any).mock.calls[0];
    expect(url).toBe("/api/materi?mapel=Fisika");
  });

  it("fetchMateriDetail returns materi + bahan", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ materi: { id: "m1" }, bahan: [] }) });
    const d = await fetchMateriDetail("m1");
    expect(d.materi.id).toBe("m1");
    expect(d.bahan).toEqual([]);
  });

  it("fetchBahan returns raw markdown content", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ id: "b1", judul: "X", isi: "# X" }) });
    const b = await fetchBahan("b1");
    expect(b.isi).toContain("# X");
  });

  it("fetchMastery returns band rows", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ data: [{ materi_id: "m1", band: "kuat" }] }) });
    const rows = await fetchMastery();
    expect(rows[0].band).toBe("kuat");
  });

  it("fetchHistory returns rows", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ data: [{ bab: "Fluida" }] }) });
    const rows = await fetchHistory();
    expect(rows[0].bab).toBe("Fluida");
  });

  it("submitAsesmen posts answers body and returns result", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ submission_id: "t1", score: 5, max_score: 10 }) });
    const out = await submitAsesmen("m1", { "1": "A" });
    expect(out.score).toBe(5);
    const [url, init] = (apiFetch as any).mock.calls[0];
    expect(url).toBe("/api/asesmen/m1/submit");
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body)).toEqual({ answers: { "1": "A" } });
  });

  it("kirimPesan posts coach message and returns reply", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ percakapan_id: "pc-1", reply: "Halo!" }) });
    const out = await kirimPesan({ pertanyaan: "Apa itu foton?", bahan_ajar_id: "b1" });
    expect(out.percakapan_id).toBe("pc-1");
    const [url, init] = (apiFetch as any).mock.calls[0];
    expect(url).toBe("/api/coach");
    expect(JSON.parse(init.body)).toEqual({ pertanyaan: "Apa itu foton?", bahan_ajar_id: "b1" });
  });

  it("unwrap throws parseError message on non-ok response", async () => {
    (apiFetch as any).mockResolvedValue({ ok: false, status: 409, json: async () => ({ error: "Asesmen sudah dikerjakan." }) });
    await expect(fetchAsesmen("m1")).rejects.toThrow("Asesmen sudah dikerjakan.");
  });

  it("updateProfile PUTs nama", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ nama: "Budi", avatar_url: null }) });
    const p = await updateProfile({ nama: "Budi" });
    expect(p.nama).toBe("Budi");
    const [, init] = (apiFetch as any).mock.calls[0];
    expect(init.method).toBe("PUT");
  });
});
