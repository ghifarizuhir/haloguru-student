import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

export interface ManifestModul {
  slug: string;
  bab: string;
  mapel: string;
  fase: string;
  file: string;
  urutan: number;
}

export interface ManifestBahan {
  slug: string;
  part: number;
  part_title: string;
  file: string;
  urutan: number;
}

export interface ManifestMateri extends ManifestModul {
  bahan: ManifestBahan[];
  bank_soal_file: string | null;
}

const ROOT = new URL("..", import.meta.url).pathname;
const CONTENT = join(ROOT, "content");

export function parseFrontmatter(raw: string): Record<string, string> {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return {};
  const data: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const rawVal = line.slice(colonIdx + 1).trim();
    if (!key) continue;
    if (rawVal.startsWith('"')) {
      data[key] = JSON.parse(rawVal) as string;
    } else {
      data[key] = rawVal;
    }
  }
  return data;
}

export function slugFromPath(p: string): { slug: string; part: number } {
  const name = p.split("/").pop()!.replace(/\.md$/, "");
  const partMatch = name.match(/-(\d{2})-[^/]+$/);
  const withoutPart = partMatch ? name.slice(0, partMatch.index) : name;
  return { slug: withoutPart, part: partMatch ? Number(partMatch[1]) : 0 };
}

function walkMds(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...walkMds(p));
    else if (e.name.endsWith(".md") && e.name !== "README.md") out.push(p);
  }
  return out;
}

// One canonical file per (slug, part).
function dedupeBahanFiles(files: string[], slug: string): string[] {
  const byPart = new Map<number, string[]>();
  for (const f of files) {
    const { part } = slugFromPath(f);
    const list = byPart.get(part) ?? [];
    list.push(f);
    byPart.set(part, list);
  }
  const hasSubParts = [...byPart.keys()].some((part) => part > 0);
  const deduped: string[] = [];
  for (const [part, candidates] of [...byPart.entries()].sort((a, b) => a[0] - b[0])) {
    if (part === 0 && hasSubParts) continue;
    const conforming = candidates.filter((f) => slugFromPath(f).slug === slug);
    const chosen = (conforming.length > 0 ? conforming : candidates).sort()[0];
    deduped.push(chosen);
  }
  return deduped;
}

export function buildManifest(): ManifestMateri[] {
  const result: ManifestMateri[] = [];

  for (const mapelDir of ["fisika", "matematika"]) {
    const modulRoot = join(CONTENT, "modul_ajar", mapelDir);
    const bahanRoot = join(CONTENT, "bahan_ajar", mapelDir);
    const bankRoot = join(CONTENT, "bank_soal", mapelDir);

    const modulFiles = walkMds(modulRoot).sort();
    modulFiles.forEach((file, idx) => {
      const raw = readFileSync(file, "utf-8");
      const fm = parseFrontmatter(raw);
      const slug = fm.slug ?? slugFromPath(file).slug;

      // bahan ajar: sub-bahan parts under bahan/<mapel>/<fase>/<slug>/ plus flat
      // parent files bahan/<mapel>/<fase>/<slug>.md (matematika fase-d layout)
      const bahanFiles = dedupeBahanFiles(
        walkMds(bahanRoot).filter((f) => {
          const parts = f.split(/[/\\]/);
          const parentDir = parts.slice(-2)[0];
          const stem = parts.pop()!.replace(/\.md$/, "");
          return parentDir === slug || stem === slug;
        }),
        slug,
      );
      const bahan: ManifestBahan[] = bahanFiles.map((bFile) => {
        const { part } = slugFromPath(bFile);
        const bRaw = readFileSync(bFile, "utf-8");
        const bFm = parseFrontmatter(bRaw);
        return {
          slug,
          part,
          part_title: bFm.part_title ?? bFm.bab_title ?? `Bagian ${part}`,
          file: relative(ROOT, bFile),
          urutan: part,
        };
      });

      // bank soal: bank/<slug>.md if exists
      const bankFile = walkMds(bankRoot).find((f) =>
        f.endsWith(`/${slug}.md`) || f.endsWith(`\\${slug}.md`),
      );

      result.push({
        slug,
        bab: fm.bab_title ?? fm.label ?? slug,
        mapel: fm.mata_pelajaran ?? mapelDir,
        fase: fm.fase ?? "",
        file: relative(ROOT, file),
        urutan: idx + 1,
        bahan,
        bank_soal_file: bankFile ? relative(ROOT, bankFile) : null,
      });
    });
  }

  return result;
}

if (process.argv[1]?.includes("build-manifest")) {
  const manifest = buildManifest();
  writeFileSync(join(ROOT, "manifest.json"), JSON.stringify(manifest, null, 2));
  const withSoal = manifest.filter((m) => m.bank_soal_file).length;
  const withBahan = manifest.filter((m) => m.bahan.length > 0).length;
  console.log(
    `manifest: ${manifest.length} materi, ${withBahan} with bahan, ${withSoal} with bank soal`,
  );
}
