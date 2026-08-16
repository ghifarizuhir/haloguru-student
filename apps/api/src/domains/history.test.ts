import { describe, expect, it, vi } from "vitest";
import { listHistory } from "./history.js";

describe("history domain", () => {
  it("returns taken assessments joined with materi label", async () => {
    const base = {
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      limit: vi.fn().mockResolvedValue({
        data: [
          {
            id: "t1", materi_id: "m1", skor: 8, max_skor: 10,
            dikerjakan_at: "2026-01-01",
            materi: { bab: "Fluida", mapel: "Fisika", fase: "Fase F" },
          },
        ],
        error: null,
      }),
    };
    const client = { from: vi.fn().mockReturnValue(base) } as any;
    const rows = await listHistory(client, "user-1");
    expect(rows[0].bab).toBe("Fluida");
    expect(rows[0].mapel).toBe("Fisika");
    expect(rows[0].skor).toBe(8);
    expect(client.from).toHaveBeenCalledWith("asesmen_taken");
    expect(base.eq).toHaveBeenCalledWith("user_id", "user-1");
  });

  it("returns empty list", async () => {
    const base = {
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      limit: vi.fn().mockResolvedValue({ data: [], error: null }),
    };
    const client = { from: vi.fn().mockReturnValue(base) } as any;
    const rows = await listHistory(client, "user-1");
    expect(rows).toEqual([]);
  });
});
