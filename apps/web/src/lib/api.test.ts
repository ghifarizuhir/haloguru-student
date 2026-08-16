import { describe, expect, it, vi, beforeEach } from "vitest";
import { fetchMateri, fetchMateriDetail, fetchBahan, fetchMastery, fetchHistory } from "./api";

vi.mock("./apiFetch", () => ({
  apiFetch: vi.fn(),
  parseError: vi.fn().mockRejectedValue(new Error("Terjadi kesalahan.")),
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
});
