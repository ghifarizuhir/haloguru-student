import { describe, expect, it, vi } from "vitest";
import { upsertMateri } from "./seed.js";

function mockClient() {
  const upsert = vi.fn().mockResolvedValue({ error: null });
  const from = () => ({ upsert });
  return { supabase: { from } as any, upsert };
}

describe("seed upsert", () => {
  it("upserts materi rows via service client", async () => {
    const { supabase, upsert } = mockClient();
    const materi = [
      {
        slug: "fisika-fluida-statis-dinamis-fase-f",
        mapel: "Fisika",
        fase: "Fase F",
        bab: "Fluida Statis dan Dinamis",
        urutan: 1,
        isi: "# Fluida",
      },
    ];
    await upsertMateri(supabase, materi);
    expect(upsert).toHaveBeenCalledWith(
      expect.arrayContaining([expect.objectContaining({ slug: expect.any(String) })]),
      { onConflict: "slug" },
    );
  });

  it("fails loudly on db error", async () => {
    const supabase = {
      from: () => ({ upsert: vi.fn().mockResolvedValue({ error: new Error("db down") }) }),
    } as any;
    await expect(upsertMateri(supabase, [])).rejects.toThrow("db down");
  });
});
