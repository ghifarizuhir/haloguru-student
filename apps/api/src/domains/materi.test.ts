import { describe, expect, it, vi } from "vitest";
import { listMateri, getMateriDetail, listBahanAjar, getBahanAjar } from "./materi.js";
import { AppError } from "../infrastructure/errors.js";

type MockResult = { data: unknown; error: unknown };

/** Chainable + awaitable query-builder mock. Every awaited terminal call
 *  (maybeSingle, or awaiting the builder itself) consumes one queued result. */
function mockClient(results: MockResult[] = []) {
  const queue: MockResult[] = [...results, { data: null, error: null }];
  const builder: any = {
    select: vi.fn(() => builder),
    eq: vi.fn(() => builder),
    order: vi.fn(() => builder),
    maybeSingle: vi.fn(async () => queue.shift() ?? { data: null, error: null }),
    then: (resolve: (r: MockResult) => void) =>
      resolve(queue.shift() ?? { data: null, error: null }),
  };
  const from = vi.fn(() => builder);
  return { supabase: { from } as any, builder };
}

const MATERI_ROW = {
  id: "m1",
  slug: "fisika-fluida",
  mapel: "Fisika",
  fase: "Fase F",
  bab: "Fluida Statis dan Dinamis",
  urutan: 1,
  isi: "# Fluida",
  created_at: "2026-01-01",
};

describe("materi domain", () => {
  it("lists materi with mapel filter", async () => {
    const { supabase, builder } = mockClient([{ data: [MATERI_ROW], error: null }]);
    const rows = await listMateri(supabase, { mapel: "Fisika" });
    expect(rows).toHaveLength(1);
    expect(rows[0].slug).toBe("fisika-fluida");
    expect(supabase.from).toHaveBeenCalledWith("materi");
    expect(builder.select).toHaveBeenCalledWith("id, slug, mapel, fase, bab, urutan");
    expect(builder.eq).toHaveBeenCalledWith("mapel", "Fisika");
  });

  it("returns empty list on no rows", async () => {
    const { supabase } = mockClient([{ data: [], error: null }]);
    const rows = await listMateri(supabase, {});
    expect(rows).toEqual([]);
  });

  it("throws AppError 404 when materi not found", async () => {
    const { supabase } = mockClient();
    await expect(getMateriDetail(supabase, "nope")).rejects.toThrow(AppError);
    await expect(getMateriDetail(supabase, "nope")).rejects.toThrow("Materi tidak ditemukan.");
    expect(supabase.from).toHaveBeenCalledWith("materi");
  });

  it("returns materi detail with bahan list", async () => {
    const { supabase } = mockClient([
      { data: MATERI_ROW, error: null },
      { data: [{ id: "b1", judul: "Efek Fotolistrik", urutan: 1 }], error: null },
    ]);
    const detail = await getMateriDetail(supabase, "m1");
    expect(detail.materi.bab).toBe("Fluida Statis dan Dinamis");
    expect(detail.bahan).toHaveLength(1);
    expect(detail.bahan[0].judul).toBe("Efek Fotolistrik");
  });

  it("lists bahan ajar for a materi", async () => {
    const { supabase, builder } = mockClient([
      { data: [{ id: "b1", judul: "X", urutan: 2 }], error: null },
    ]);
    const rows = await listBahanAjar(supabase, "m1");
    expect(rows[0].urutan).toBe(2);
    expect(supabase.from).toHaveBeenCalledWith("bahan_ajar");
    expect(builder.select).toHaveBeenCalledWith("id, judul, urutan");
  });

  it("returns bahan detail with isi", async () => {
    const { supabase } = mockClient([
      {
        data: {
          id: "b1",
          materi_id: "m1",
          judul: "X",
          isi: "# X",
          mapel: "Fisika",
          fase: "Fase F",
          created_at: "2026-01-01",
        },
        error: null,
      },
    ]);
    const b = await getBahanAjar(supabase, "b1");
    expect(b.isi).toContain("# X");
    expect(b.mapel).toBe("Fisika");
  });
});
