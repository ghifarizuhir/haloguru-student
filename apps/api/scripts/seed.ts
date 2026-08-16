import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { parseFrontmatter } from "@haloguru-student/seed/scripts/build-manifest.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SEED_ROOT = join(__dirname, "../../../packages/seed");

export interface MateriInsert {
  slug: string;
  mapel: string;
  fase: string;
  bab: string;
  urutan: number;
  isi: string;
}

export interface BahanRow {
  materi_slug: string;
  judul: string;
  urutan: number;
  isi: string;
  mapel: string;
  fase: string;
}

export interface BankRow {
  materi_slug: string;
  topik: string;
  soal: unknown[];
}

export type FileReader = (relPath: string) => string;

export async function upsertMateri(
  client: SupabaseClient,
  materi: MateriInsert[],
): Promise<void> {
  const { error } = await client.from("materi").upsert(materi, { onConflict: "slug" });
  if (error) throw error;
}

export function buildRowsFromManifest(
  manifest: any[],
  readFile: FileReader,
): { materiRows: MateriInsert[]; bahanRows: BahanRow[]; bankRows: BankRow[] } {
  const materiRows: MateriInsert[] = [];
  const bahanRows: BahanRow[] = [];
  const bankRows: BankRow[] = [];

  for (const m of manifest) {
    const isi = readFile(m.file).replace(/^---\n[\s\S]*?\n---\n?/, "");
    materiRows.push({
      slug: m.slug,
      mapel: m.mapel,
      fase: m.fase,
      bab: m.bab,
      urutan: m.urutan,
      isi,
    });
    for (const b of m.bahan) {
      const body = readFile(b.file).replace(/^---\n[\s\S]*?\n---\n?/, "");
      bahanRows.push({
        materi_slug: m.slug,
        judul: b.part_title,
        urutan: b.urutan,
        isi: body,
        mapel: m.mapel,
        fase: m.fase,
      });
    }
    if (m.bank_soal_file) {
      const raw = readFile(m.bank_soal_file);
      const fm = parseFrontmatter(raw);
      const body = raw.replace(/^---\n[\s\S]*?\n---\n?/, "").trim();
      let soal: unknown[];
      try {
        soal = JSON.parse(body);
      } catch (e) {
        throw new Error(`bank soal parse failed for ${m.slug}: ${(e as Error).message}`);
      }
      bankRows.push({ materi_slug: m.slug, topik: fm.bab_title ?? m.bab, soal });
    }
  }

  return { materiRows, bahanRows, bankRows };
}

export async function seedRows(
  client: SupabaseClient,
  materiRows: MateriInsert[],
  bahanRows: BahanRow[],
  bankRows: BankRow[],
) {
  await upsertMateri(client, materiRows);
  const { data: materiRows2, error: mErr } = await client
    .from("materi")
    .select("id, slug");
  if (mErr) throw mErr;
  const idBySlug = new Map((materiRows2 ?? []).map((r: any) => [r.slug, r.id]));

  const bahanInserts = bahanRows
    .filter((b) => idBySlug.has(b.materi_slug))
    .map((b) => ({
      materi_id: idBySlug.get(b.materi_slug),
      judul: b.judul,
      urutan: b.urutan,
      isi: b.isi,
      mapel: b.mapel,
      fase: b.fase,
    }));
  const bankInserts = bankRows
    .filter((b) => idBySlug.has(b.materi_slug))
    .map((b) => ({
      materi_id: idBySlug.get(b.materi_slug),
      topik: b.topik,
      soal: b.soal,
    }));

  const { error: bErr } = await client.from("bahan_ajar").upsert(bahanInserts, {
    onConflict: "materi_id,urutan",
  });
  if (bErr) throw bErr;
  const { error: kErr } = await client.from("bank_soal").upsert(bankInserts, {
    onConflict: "materi_id",
  });
  if (kErr) throw kErr;

  return { materi: materiRows.length, bahan: bahanInserts.length, bank_soal: bankInserts.length };
}

/** Upsert materi + bahan ajar + bank soal. Returns counts. */
export async function seedAll(client: SupabaseClient) {
  // manifest is JSON with relative paths; resolve against the seed package dir
  const manifest: any[] = JSON.parse(
    readFileSync(join(SEED_ROOT, "manifest.json"), "utf-8"),
  );
  const { materiRows, bahanRows, bankRows } = buildRowsFromManifest(manifest, (rel) =>
    readFileSync(join(SEED_ROOT, rel), "utf-8"),
  );
  return seedRows(client, materiRows, bahanRows, bankRows);
}

if (process.argv[1]?.includes("seed")) {
  const url = process.env.SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  if (!url || !key) throw new Error("SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY required");
  const client = createClient(url, key);
  const counts = await seedAll(client);
  console.log(`seed complete: ${JSON.stringify(counts)}`);
}
