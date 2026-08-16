import { describe, expect, it, vi } from "vitest";
import { bandForPct, buildMasterySnapshot, listMastery } from "./mastery.js";

function masteryClient(data: any[]) {
  const base = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    order: vi.fn().mockResolvedValue({ data, error: null }),
  };
  const from = vi.fn().mockReturnValue(base);
  return { from } as any;
}

describe("mastery band", () => {
  it("bands 90 as kuat", () => expect(bandForPct(90)).toBe("kuat"));
  it("bands 70 as cukup", () => expect(bandForPct(70)).toBe("cukup"));
  it("bands 50 as perlu_didalami", () => expect(bandForPct(50)).toBe("perlu_didalami"));
  it("bands 80 as kuat (boundary)", () => expect(bandForPct(80)).toBe("kuat"));
  it("bands 60 as cukup (boundary)", () => expect(bandForPct(60)).toBe("cukup"));
  it("bands 59 as perlu_didalami (boundary)", () => expect(bandForPct(59)).toBe("perlu_didalami"));
});

describe("buildMasterySnapshot", () => {
  it("inserts snapshot with band and rounded persen", async () => {
    const insert = vi.fn().mockResolvedValue({ data: [{ id: "s" }], error: null });
    const service = { from: vi.fn().mockReturnValue({ insert }) } as any;
    await buildMasterySnapshot(service, "user-1", "m1", 8, 10);
    expect(insert).toHaveBeenCalledWith({
      user_id: "user-1",
      materi_id: "m1",
      persen_benar: 80,
      band: "kuat",
    });
  });

  it("inserts 0 persen when maxScore 0", async () => {
    const insert = vi.fn().mockResolvedValue({ data: [{ id: "s" }], error: null });
    const service = { from: vi.fn().mockReturnValue({ insert }) } as any;
    await buildMasterySnapshot(service, "user-1", "m1", 0, 0);
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({ persen_benar: 0, band: "perlu_didalami" }));
  });
});

describe("listMastery", () => {
  it("groups snapshots per materi and computes trend", async () => {
    const client = masteryClient([
      {
        materi_id: "m1",
        persen_benar: 50,
        band: "perlu_didalami",
        dibuat_at: "2026-01-01",
        materi: { bab: "Fluida", mapel: "Fisika", fase: "Fase F" },
      },
      {
        materi_id: "m1",
        persen_benar: 90,
        band: "kuat",
        dibuat_at: "2026-01-02",
        materi: { bab: "Fluida", mapel: "Fisika", fase: "Fase F" },
      },
      {
        materi_id: "m2",
        persen_benar: 70,
        band: "cukup",
        dibuat_at: "2026-01-01",
        materi: { bab: "Vektor", mapel: "Fisika", fase: "Fase F" },
      },
    ]);
    const rows = await listMastery(client, "user-1");
    expect(rows).toHaveLength(2);
    const m1 = rows.find((r: any) => r.materi_id === "m1")!;
    expect(m1.band).toBe("kuat");
    expect(m1.trend).toBe("naik");
    expect(m1.attempts).toBe(2);
    expect(m1.bab).toBe("Fluida");
    expect(m1.mapel).toBe("Fisika");
    expect(m1.fase).toBe("Fase F");
    const m2 = rows.find((r: any) => r.materi_id === "m2")!;
    expect(m2.trend).toBe("stuck");
  });

  it("returns empty list when no snapshots", async () => {
    const client = masteryClient([]);
    const rows = await listMastery(client, "user-1");
    expect(rows).toEqual([]);
  });
});
