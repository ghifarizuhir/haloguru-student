import { describe, expect, it } from "vitest";
import { parseFrontmatter, slugFromPath, buildManifest } from "./build-manifest.js";

describe("manifest builder", () => {
  it("parses frontmatter from a modul file", () => {
    const md = [
      "---",
      'slug: fisika-fluida-statis-dinamis-fase-f',
      'label: "Fisika - Fluida Statis & Dinamis (Fase F)"',
      "mata_pelajaran: Fisika",
      "fase: Fase F",
      'tingkat: "11"',
      "bab_title: Fluida Statis dan Dinamis",
      "difficulty: Sedang",
      "---",
      "# MODUL AJAR",
    ].join("\n");
    const fm = parseFrontmatter(md);
    expect(fm.slug).toBe("fisika-fluida-statis-dinamis-fase-f");
    expect(fm.mata_pelajaran).toBe("Fisika");
    expect(fm.fase).toBe("Fase F");
  });

  it("extracts slug + part from bahan ajar filename", () => {
    const { slug, part } = slugFromPath(
      "content/bahan_ajar/fisika/fase-f/fisika-gejala-kuantum-fase-f/fisika-gejala-kuantum-fase-f-03-efek-fotolistrik.md",
    );
    expect(slug).toBe("fisika-gejala-kuantum-fase-f");
    expect(part).toBe(3);
  });

  it("handles a value that contains a colon (split on first colon only)", () => {
    const md = [
      "---",
      "bab_title: Dinamika Gerak: Hukum Newton dan Gravitasi",
      "---",
      "# MODUL AJAR",
    ].join("\n");
    const fm = parseFrontmatter(md);
    expect(fm.bab_title).toBe("Dinamika Gerak: Hukum Newton dan Gravitasi");
  });

  it("parses bank soal JSON array from frontmatter-delimited body", () => {
    const md = [
      "---",
      "source_slug: fisika-fluida-statis-dinamis-fase-f",
      "bab_title: Fluida Statis dan Dinamis",
      "---",
      '[{"jenis_soal":"pilihan_ganda","question_text":"P = ?","options":{"A":"ρgh"},"correct_answer":"A"}]',
    ].join("\n");
    const fm = parseFrontmatter(md);
    expect(fm.source_slug).toBe("fisika-fluida-statis-dinamis-fase-f");
  });

  it("builds a manifest over the real content tree", () => {
    const manifest = buildManifest();
    expect(manifest).toHaveLength(52);
    expect(manifest.filter((m) => m.bahan.length > 0)).toHaveLength(52);
    expect(manifest.filter((m) => m.bank_soal_file)).toHaveLength(39);
  });

  it("keeps exactly one canonical bahan per (slug, urutan) across the real tree", () => {
    const manifest = buildManifest();
    const seen = new Set<string>();
    const dups: string[] = [];
    for (const m of manifest) {
      for (const b of m.bahan) {
        const key = `${m.slug}|${b.urutan}`;
        if (seen.has(key)) dups.push(key);
        seen.add(key);
      }
    }
    expect(dups).toEqual([]);
  });

  it("resolves the trigonometri collision to the canonical 7 sub-bahan", () => {
    const manifest = buildManifest();
    const trig = manifest.find((m) => m.slug === "matematika-trigonometri-fase-e");
    expect(trig).toBeDefined();
    expect(trig!.bahan.map((b) => b.urutan)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(trig!.bahan.every((b) => b.file.includes("matematika-trigonometri-fase-e-"))).toBe(true);
  });

  it("drops the flat parent when canonical sub-bahan parts exist", () => {
    const manifest = buildManifest();
    const spldv = manifest.find(
      (m) => m.slug === "matematika-sistem-persamaan-pertidaksamaan-linear-fase-e",
    );
    expect(spldv).toBeDefined();
    expect(spldv!.bahan.map((b) => b.urutan)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("keeps the flat parent when it is the only bahan file for a modul", () => {
    const manifest = buildManifest();
    const aritmetika = manifest.find((m) => m.slug === "matematika-aritmetika-sosial-fase-d");
    expect(aritmetika).toBeDefined();
    expect(aritmetika!.bahan.map((b) => b.urutan)).toEqual([0]);
  });
});
