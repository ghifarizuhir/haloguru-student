import { describe, expect, it, vi } from "vitest";
import {
  upsertMateri,
  buildRowsFromManifest,
  seedRows,
  type BahanRow,
  type BankRow,
  type MateriInsert,
} from "./seed.js";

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

describe("buildRowsFromManifest", () => {
  const manifest = [
    {
      slug: "s1",
      bab: "Bab 1",
      mapel: "Fisika",
      fase: "Fase F",
      file: "modul.md",
      urutan: 1,
      bahan: [
        { slug: "s1", part: 1, part_title: "Bagian Satu", file: "bahan-1.md", urutan: 1 },
        { slug: "s1", part: 2, part_title: "Bagian Dua", file: "bahan-2.md", urutan: 2 },
      ],
      bank_soal_file: "bank.md",
    },
  ];
  const files: Record<string, string> = {
    "modul.md": "---\nslug: s1\n---\n# Modul\nkonten modul",
    "bahan-1.md": "---\npart_title: Bagian Satu\n---\nisi bahan 1",
    "bahan-2.md": "---\npart_title: Bagian Dua\n---\nisi bahan 2",
    "bank.md": '---\nbab_title: Bank Bab\n---\n[{"q": 1}, {"q": 2}]',
  };
  const readFile = (rel: string) => files[rel];

  it("maps manifest to rows", () => {
    const { materiRows, bahanRows, bankRows } = buildRowsFromManifest(manifest, readFile);

    expect(materiRows).toHaveLength(1);
    expect(materiRows[0]).toMatchObject({ slug: "s1", bab: "Bab 1", urutan: 1 });
    expect(materiRows[0].isi).toBe("# Modul\nkonten modul");
    expect(bahanRows).toHaveLength(2);
    expect(bahanRows[0]).toMatchObject({ judul: "Bagian Satu", urutan: 1 });
    expect(bankRows).toHaveLength(1);
    expect(bankRows[0].topik).toBe("Bank Bab");
    expect(bankRows[0].soal).toHaveLength(2);
  });

  it("throws on malformed bank soal JSON", () => {
    const badManifest = [
      { ...manifest[0], bank_soal_file: "bank-bad.md" },
    ];
    const badFiles: Record<string, string> = { ...files, "bank-bad.md": "---\nbab_title: X\n---\n[broken" };

    expect(() => buildRowsFromManifest(badManifest, (rel) => badFiles[rel])).toThrow(
      /bank soal parse failed/,
    );
  });
});

describe("seedAll", () => {
  it("upserts bahan and bank rows with resolved ids", async () => {
    const materiUpsert = vi.fn().mockResolvedValue({ error: null });
    const select = vi.fn().mockResolvedValue({ data: [{ slug: "s1", id: "m-id" }], error: null });
    const bahanUpsert = vi.fn().mockResolvedValue({ error: null });
    const bankUpsert = vi.fn().mockResolvedValue({ error: null });
    const supabase = {
      from: (table: string) => {
        if (table === "materi") return { upsert: materiUpsert, select };
        if (table === "bahan_ajar") return { upsert: bahanUpsert };
        return { upsert: bankUpsert };
      },
    } as any;

    const materiRows: MateriInsert[] = [
      { slug: "s1", mapel: "Fisika", fase: "Fase F", bab: "Bab 1", urutan: 1, isi: "# Modul" },
    ];
    const bahanRows: BahanRow[] = [
      {
        materi_slug: "s1",
        judul: "Bagian Satu",
        urutan: 1,
        isi: "isi bahan 1",
        mapel: "Fisika",
        fase: "Fase F",
      },
    ];
    const bankRows: BankRow[] = [{ materi_slug: "s1", topik: "Bab 1", soal: [{ q: 1 }] }];

    await seedRows(supabase, materiRows, bahanRows, bankRows);

    expect(materiUpsert).toHaveBeenCalledWith(materiRows, { onConflict: "slug" });
    expect(select).toHaveBeenCalledWith("id, slug");
    expect(bahanUpsert).toHaveBeenCalledWith(
      [
        {
          materi_id: "m-id",
          judul: "Bagian Satu",
          urutan: 1,
          isi: "isi bahan 1",
          mapel: "Fisika",
          fase: "Fase F",
        },
      ],
      { onConflict: "materi_id,urutan" },
    );
    expect(bankUpsert).toHaveBeenCalledWith(
      [{ materi_id: "m-id", topik: "Bab 1", soal: [{ q: 1 }] }],
      { onConflict: "materi_id" },
    );
  });
});
