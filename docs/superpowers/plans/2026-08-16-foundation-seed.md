# haloguru-student Foundation Implementation Plan (Plan 1/3)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Scaffold the `haloguru-student` monorepo (npm workspaces), shared contracts package, seed content package (fisika + matematika), Supabase schema + RLS migration, and a seed script that loads content idempotently.

**Architecture:** Monorepo npm workspaces with `apps/api` (Hono, Cloudflare Workers), `apps/web` (Vite React, later plan), `packages/contracts` (zod schemas shared by api+web), `packages/seed` (copied content + manifest). Content model: `materi` (modul ajar payung) → `bahan_ajar` (sub-topik) + `bank_soal` (soal JSON). No kelas/guru/subscription tables.

**Tech Stack:** TypeScript 5.8, npm workspaces, zod 3, @supabase/supabase-js 2, vitest 4, hono 4 (next plan), plain-toml.

**Spec:** `docs/superpowers/specs/2026-08-16-haloguru-student-design.md`

---

## Task 1: Root monorepo scaffold

**Files:**
- Create: `/home/ghifari/haloguru-student/package.json`
- Create: `/home/ghifari/haloguru-student/tsconfig.base.json`
- Create: `/home/ghifari/haloguru-student/.gitignore`
- Create: `/home/ghifari/haloguru-student/.npmrc`

- [ ] **Step 1: Create root package.json**

```json
{
  "name": "haloguru-student",
  "private": true,
  "type": "module",
  "workspaces": ["apps/*", "packages/*"],
  "scripts": {
    "dev": "concurrently -n api,web -c blue,green \"npm run dev -w apps/api\" \"npm run dev -w apps/web\"",
    "build": "npm run build -w apps/api && npm run build -w apps/web",
    "test": "vitest run",
    "lint": "tsc --noEmit",
    "typecheck": "npm run lint"
  },
  "devDependencies": {
    "concurrently": "^9.1.2",
    "typescript": "~5.8.2",
    "vitest": "^4.1.8"
  }
}
```

- [ ] **Step 2: Create tsconfig.base.json**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022"],
    "strict": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true
  }
}
```

- [ ] **Step 3: Create .gitignore**

```
node_modules/
dist/
.wrangler/
supabase/.temp/
*.tsbuildinfo
.env
.env.local
```

- [ ] **Step 4: Create .npmrc**

```
engine-strict=false
```

- [ ] **Step 5: Create vitest.config.ts (root)**

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["apps/**/*.test.ts", "apps/**/*.test.tsx", "packages/**/*.test.ts"],
    environment: "node",
  },
});
```

- [ ] **Step 6: Install and verify**

Run: `npm install`
Expected: creates `package-lock.json`, `node_modules/` without errors.

- [ ] **Step 7: Commit**

```bash
git add package.json tsconfig.base.json .gitignore .npmrc vitest.config.ts package-lock.json
git commit -m "chore: scaffold monorepo root with npm workspaces"
```

---

## Task 2: packages/contracts — shared zod schemas

**Files:**
- Create: `/home/ghifari/haloguru-student/packages/contracts/package.json`
- Create: `/home/ghifari/haloguru-student/packages/contracts/tsconfig.json`
- Create: `/home/ghifari/haloguru-student/packages/contracts/src/index.ts`
- Create: `/home/ghifari/haloguru-student/packages/contracts/src/schemas.ts`
- Test: `/home/ghifari/haloguru-student/packages/contracts/src/schemas.test.ts`

- [ ] **Step 1: Create package.json**

```json
{
  "name": "@haloguru-student/contracts",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "main": "src/index.ts",
  "types": "src/index.ts",
  "exports": {
    ".": "./src/index.ts"
  },
  "scripts": {
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "zod": "^3.24.1"
  }
}
```

- [ ] **Step 2: Create tsconfig.json**

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "types": ["vitest/globals"]
  }
}
```

- [ ] **Step 3: Write the failing test — schemas.test.ts**

```ts
import { describe, expect, it } from "vitest";
import {
  asesmenSubmitSchema,
  bahanAjarSchema,
  bankSoalQuestionSchema,
  coachMessageSchema,
  materiSchema,
  profileSchema,
  toPublicQuestion,
} from "./schemas.js";

describe("contracts schemas", () => {
  it("parses a materi row", () => {
    const row = {
      id: "m1",
      mapel: "Fisika",
      fase: "Fase F",
      bab: "Fluida Statis dan Dinamis",
      urutan: 1,
      isi: "# Fluida",
      created_at: "2026-01-01T00:00:00Z",
    };
    expect(materiSchema.parse(row).mapel).toBe("Fisika");
  });

  it("parses a bahan ajar row", () => {
    const row = {
      id: "b1",
      materi_id: "m1",
      judul: "Efek Fotolistrik",
      urutan: 3,
      isi: "# Efek Fotolistrik",
      mapel: "Fisika",
      fase: "Fase F",
    };
    expect(bahanAjarSchema.parse(row).judul).toBe("Efek Fotolistrik");
  });

  it("parses a PGK question and strips keys in toPublicQuestion", () => {
    const q = {
      question_number: 1,
      jenis_soal: "pilihan_ganda_kompleks",
      question_text: "Pernyataan yang BENAR...",
      options: { A: "x", B: "y", C: "z" },
      correct_answers: ["A", "B"],
      explanation: "A✓ B✓",
      level_bloom: "C1",
      difficulty: "Mudah",
    };
    const pub = toPublicQuestion(q);
    expect(pub.question_number).toBe(1);
    expect("correct_answers" in pub).toBe(false);
    expect("explanation" in pub).toBe(false);
    expect(pub.options).toEqual({ A: "x", B: "y", C: "z" });
  });

  it("parses a single-answer MCQ question", () => {
    const q = {
      question_number: 2,
      jenis_soal: "pilihan_ganda",
      question_text: "P = ?",
      options: { A: "ρgh", B: "ρh", C: "gh", D: "ρg" },
      correct_answer: "A",
      explanation: "P=ρgh",
    };
    expect(bankSoalQuestionSchema.parse(q).correct_answer).toBe("A");
  });

  it("accepts valid submit body", () => {
    const body = { answers: { "1": "A", "2": ["A", "B"] } };
    expect(asesmenSubmitSchema.parse(body).answers["1"]).toBe("A");
  });

  it("rejects submit body without answers", () => {
    expect(() => asesmenSubmitSchema.parse({})).toThrow();
  });

  it("parses a coach message body", () => {
    const body = { pertanyaan: "Kenapa elektron keluar?", materi_id: "m1", bahan_ajar_id: "b1" };
    expect(coachMessageSchema.parse(body).pertanyaan).toBe("Kenapa elektron keluar?");
  });

  it("parses profile", () => {
    expect(profileSchema.parse({ nama: "Dina" }).nama).toBe("Dina");
  });
});
```

- [ ] **Step 4: Run test to verify it fails**

Run: `npx vitest run packages/contracts/src/schemas.test.ts`
Expected: FAIL — "Cannot find module './schemas.js'"

- [ ] **Step 5: Write the implementation — schemas.ts**

```ts
import { z } from "zod";

export const materiSchema = z.object({
  id: z.string(),
  mapel: z.string(),
  fase: z.string(),
  bab: z.string(),
  urutan: z.number().int().default(0),
  isi: z.string(),
  created_at: z.string(),
});

export const bahanAjarSchema = z.object({
  id: z.string(),
  materi_id: z.string(),
  judul: z.string(),
  urutan: z.number().int().default(0),
  isi: z.string(),
  mapel: z.string(),
  fase: z.string(),
});

/** Per-question bank_soal entry as stored (WITH answer keys — server-side only). */
export const bankSoalQuestionSchema = z.object({
  question_number: z.number().int().optional(),
  jenis_soal: z.enum(["pilihan_ganda", "pilihan_ganda_kompleks", "isian", "esai"]),
  level_bloom: z.string().optional(),
  difficulty: z.string().optional(),
  question_text: z.string(),
  options: z.record(z.string(), z.string()).optional(),
  correct_answer: z.string().optional(),
  correct_answers: z.array(z.string()).optional(),
  answer_key: z.string().optional(),
  explanation: z.string().optional(),
});

export type BankSoalQuestion = z.infer<typeof bankSoalQuestionSchema>;

/** Student-safe shape: keys + explanation stripped. */
export function toPublicQuestion(q: BankSoalQuestion) {
  const { correct_answer, correct_answers, answer_key, explanation, ...pub } = q;
  return pub;
}

export const asesmenSubmitSchema = z.object({
  answers: z.record(z.string(), z.union([z.string(), z.array(z.string())])),
});

export const coachMessageSchema = z.object({
  pertanyaan: z.string().min(1).max(2000),
  materi_id: z.string().optional(),
  bahan_ajar_id: z.string().optional(),
});

export const profileSchema = z.object({
  nama: z.string().min(1).max(100),
  avatar_url: z.string().url().optional().nullable(),
});
```

- [ ] **Step 6: Write the exports — index.ts**

```ts
export * from "./schemas.js";
```

- [ ] **Step 7: Run test to verify it passes**

Run: `npx vitest run packages/contracts/src/schemas.test.ts`
Expected: PASS (8 tests)

- [ ] **Step 8: Typecheck**

Run: `npx tsc --noEmit -p packages/contracts/tsconfig.json`
Expected: no errors

- [ ] **Step 9: Commit**

```bash
git add packages/contracts/
git commit -m "feat(contracts): shared zod schemas for materi, asesmen, coach"
```

---

## Task 3: packages/seed — content copy + manifest

**Files:**
- Create: `/home/ghifari/haloguru-student/packages/seed/package.json`
- Create: `/home/ghifari/haloguru-student/packages/seed/README.md`
- Create: `/home/ghifari/haloguru-student/packages/seed/scripts/build-manifest.ts`
- Create: `/home/ghifari/haloguru-student/packages/seed/scripts/build-manifest.test.ts`
- Create: `/home/ghifari/haloguru-student/packages/seed/manifest.json` (generated)

- [ ] **Step 1: Create package.json**

```json
{
  "name": "@haloguru-student/seed",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build-manifest": "tsx scripts/build-manifest.ts"
  },
  "dependencies": {
    "tsx": "^4.19.2",
    "yaml": "^2.6.1"
  }
}
```

- [ ] **Step 2: Copy content from haloguru repo**

```bash
mkdir -p packages/seed/content
cp -r /home/ghifari/haloguru/docs/seed/modul_ajar/fisika packages/seed/content/modul_ajar/fisika
cp -r /home/ghifari/haloguru/docs/seed/modul_ajar/matematika packages/seed/content/modul_ajar/matematika
cp -r /home/ghifari/haloguru/docs/seed/bahan_ajar/fisika packages/seed/content/bahan_ajar/fisika
cp -r /home/ghifari/haloguru/docs/seed/bahan_ajar/matematika packages/seed/content/bahan_ajar/matematika
cp -r /home/ghifari/haloguru/docs/seed/bank_soal/fisika packages/seed/content/bank_soal/fisika
cp -r /home/ghifari/haloguru/docs/seed/bank_soal/matematika packages/seed/content/bank_soal/matematika
find packages/seed/content -type f -name '*.md' | wc -l
```

Expected: 52 modul + 269 bahan + 39 bank soal = 360 markdown files.

- [ ] **Step 3: Write the failing test — build-manifest.test.ts**

```ts
import { describe, expect, it } from "vitest";
import { parseFrontmatter, slugFromPath } from "./build-manifest.js";

describe("manifest builder", () => {
  it("parses frontmatter from a modul file", () => {
    const md = [
      "---",
      'slug: fisika-fluida-statis-dinamis-fase-f',
      'label: "Fisika - Fluida Statis & Dinamis (Fase F)"',
      "mata_pelajaran: Fisika",
      "fase: Fase F",
      "tingkat: \"11\"",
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
});
```

- [ ] **Step 4: Run test to verify it fails**

Run: `npx vitest run packages/seed/scripts/build-manifest.test.ts`
Expected: FAIL — "Cannot find module './build-manifest.js'"

- [ ] **Step 5: Write the implementation — build-manifest.ts**

```ts
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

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
  return parse(m[1]) as Record<string, string>;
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

      // bahan ajar: files under bahan/<slug>/ with part NN in filename
      const bahanFiles = walkMds(join(bahanRoot, slug)).sort();
      const bahan: ManifestBahan[] = bahanFiles.map((bFile) => {
        const { part } = slugFromPath(bFile);
        const bRaw = readFileSync(bFile, "utf-8");
        const bFm = parseFrontmatter(bRaw);
        return {
          slug,
          part,
          part_title: bFm.part_title ?? `Bagian ${part}`,
          file: bFile,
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
        file,
        urutan: idx + 1,
        bahan,
        bank_soal_file: bankFile ?? null,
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
```

- [ ] **Step 6: Run test to verify it passes**

Run: `npx vitest run packages/seed/scripts/build-manifest.test.ts`
Expected: PASS (3 tests)

- [ ] **Step 7: Generate manifest and verify counts**

Run: `npm run build-manifest -w packages/seed`
Expected output similar to: `manifest: 52 materi, 52 with bahan, 39 with bank soal`

- [ ] **Step 8: Verify a sample entry**

Run: `node -e "const m=require('./packages/seed/manifest.json'); console.log(m[0].slug, m[0].bahan.length, m[0].bank_soal_file)"`
Expected: a fisika materi with bahan count > 0 and a bank soal path.

- [ ] **Step 9: Commit**

```bash
git add packages/seed/
git commit -m "feat(seed): fisika+matematika content copy + manifest builder"
```

---

## Task 4: Supabase schema + RLS migration

**Files:**
- Create: `/home/ghifari/haloguru-student/supabase/migrations/0001_init.sql`

- [ ] **Step 1: Write the migration — 0001_init.sql**

```sql
-- haloguru-student: student-only schema. No kelas/guru/subscription tables.

create table public.materi (
  id uuid primary key default gen_random_uuid(),
  mapel text not null,
  fase text not null,
  bab text not null,
  urutan int not null default 0,
  isi text not null,
  slug text not null unique,
  created_at timestamptz not null default now(),
  unique (mapel, fase, bab)
);

create table public.bahan_ajar (
  id uuid primary key default gen_random_uuid(),
  materi_id uuid not null references public.materi(id) on delete cascade,
  judul text not null,
  urutan int not null default 0,
  isi text not null,
  mapel text not null,
  fase text not null,
  created_at timestamptz not null default now()
);

create index bahan_ajar_materi_idx on public.bahan_ajar (materi_id, urutan);

-- soal JSON contains correct_answer/correct_answers — server-only read
-- (service-role). NO RLS select policy on this table; students never read it.
create table public.bank_soal (
  id uuid primary key default gen_random_uuid(),
  materi_id uuid not null references public.materi(id) on delete cascade,
  topik text not null,
  soal jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index bank_soal_materi_idx on public.bank_soal (materi_id);

create table public.asesmen_taken (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  materi_id uuid not null references public.materi(id) on delete cascade,
  skor int not null,
  max_skor int not null,
  jawaban jsonb not null default '{}'::jsonb,
  dikerjakan_at timestamptz not null default now(),
  unique (user_id, materi_id)
);

create index asesmen_taken_user_idx on public.asesmen_taken (user_id, dikerjakan_at desc);

create table public.mastery_snapshot (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  materi_id uuid not null references public.materi(id) on delete cascade,
  persen_benar numeric not null check (persen_benar >= 0 and persen_benar <= 100),
  band text not null check (band in ('kuat', 'cukup', 'perlu_didalami')),
  dibuat_at timestamptz not null default now()
);

create index mastery_snapshot_user_idx on public.mastery_snapshot (user_id, materi_id, dibuat_at desc);

create table public.coach_riwayat (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  materi_id uuid references public.materi(id) on delete set null,
  bahan_ajar_id uuid references public.bahan_ajar(id) on delete set null,
  pesan jsonb not null default '[]'::jsonb,
  token_terpakai int not null default 0,
  dibuat_at timestamptz not null default now()
);

create index coach_riwayat_user_idx on public.coach_riwayat (user_id, dibuat_at desc);

-- RLS: content readable by any authenticated user
alter table public.materi enable row level security;
alter table public.bahan_ajar enable row level security;
alter table public.bank_soal enable row level security;
alter table public.asesmen_taken enable row level security;
alter table public.mastery_snapshot enable row level security;
alter table public.coach_riwayat enable row level security;

create policy "materi readable by authed users"
  on public.materi for select to authenticated using (true);

create policy "bahan ajar readable by authed users"
  on public.bahan_ajar for select to authenticated using (true);

-- bank_soal intentionally has NO select policy — server-only (service-role bypasses RLS).
create policy "asesmen_taken owner select"
  on public.asesmen_taken for select to authenticated using (auth.uid() = user_id);

create policy "mastery owner select"
  on public.mastery_snapshot for select to authenticated using (auth.uid() = user_id);

create policy "coach owner select"
  on public.coach_riwayat for select to authenticated using (auth.uid() = user_id);

create policy "coach owner insert"
  on public.coach_riwayat for insert to authenticated with check (auth.uid() = user_id);
```

- [ ] **Step 2: Typecheck-adjacent sanity — confirm tables listed**

Run: `grep -c "create table" supabase/migrations/0001_init.sql`
Expected: 6

- [ ] **Step 3: Commit**

```bash
git add supabase/migrations/0001_init.sql
git commit -m "feat(db): student-only schema + RLS (materi, bahan, bank_soal, asesmen, mastery, coach)"
```

---

## Task 5: apps/api scaffold — Hono worker skeleton

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/api/package.json`
- Create: `/home/ghifari/haloguru-student/apps/api/tsconfig.json`
- Create: `/home/ghifari/haloguru-student/apps/api/wrangler.toml`
- Create: `/home/ghifari/haloguru-student/apps/api/src/index.ts`
- Create: `/home/ghifari/haloguru-student/apps/api/src/app.ts`
- Test: `/home/ghifari/haloguru-student/apps/api/src/app.test.ts`

- [ ] **Step 1: Create package.json**

```json
{
  "name": "@haloguru-student/api",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "wrangler dev",
    "build": "tsc --noEmit && wrangler deploy --dry-run",
    "typecheck": "tsc --noEmit",
    "test": "vitest run"
  },
  "dependencies": {
    "@haloguru-student/contracts": "*",
    "@hono/node-server": "^1.13.7",
    "@supabase/supabase-js": "^2.107.0",
    "hono": "^4.6.14",
    "zod": "^3.24.1"
  },
  "devDependencies": {
    "@cloudflare/workers-types": "^4.20250614.0",
    "wrangler": "^4.0.0"
  }
}
```

- [ ] **Step 2: Create tsconfig.json**

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "types": ["@cloudflare/workers-types", "vitest/globals"],
    "lib": ["ES2022", "WebWorker"]
  }
}
```

- [ ] **Step 3: Create wrangler.toml**

```toml
name = "haloguru-student-api"
main = "src/index.ts"
compatibility_date = "2025-06-01"

[vars]
AI_PROVIDER = "gemini"
```

- [ ] **Step 4: Write the failing test — app.test.ts**

```ts
import { describe, expect, it } from "vitest";
import { app } from "./app.js";

describe("api skeleton", () => {
  it("responds 404 on unknown route", async () => {
    const res = await app.request("/api/nope");
    expect(res.status).toBe(404);
  });

  it("responds 401 on protected route without token", async () => {
    const res = await app.request("/api/materi");
    expect(res.status).toBe(401);
  });

  it("health endpoint works", async () => {
    const res = await app.request("/health");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });
});
```

- [ ] **Step 5: Run test to verify it fails**

Run: `npx vitest run apps/api/src/app.test.ts`
Expected: FAIL — module not found

- [ ] **Step 6: Write the implementation — app.ts**

```ts
import { Hono } from "hono";
import { cors } from "hono/cors";
import { authMiddleware } from "./middleware/auth.js";
import { errorMiddleware } from "./middleware/error.js";
import { healthRoute } from "./routes/health.js";

export const app = new Hono();

app.use("/api/*", cors());
app.use("/api/*", authMiddleware);
app.use("/api/*", errorMiddleware);

app.route("/health", healthRoute);

export type AppEnv = {
  Variables: {
    userId?: string;
  };
};
```

- [ ] **Step 7: Write health route — routes/health.ts**

```ts
import { Hono } from "hono";

export const healthRoute = new Hono().get("/", (c) => c.json({ ok: true }));
```

- [ ] **Step 8: Write auth middleware (stub — real Supabase verify in next plan) — middleware/auth.ts**

```ts
import { createMiddleware } from "hono/factory";

/** Placeholder: real JWT verification lands with the Supabase client in Plan 2. */
export const authMiddleware = createMiddleware(async (c, next) => {
  const auth = c.req.header("Authorization");
  if (!auth?.startsWith("Bearer ")) {
    return c.json({ error: "Tidak terautentikasi." }, 401);
  }
  await next();
});
```

- [ ] **Step 9: Write error middleware — middleware/error.ts**

```ts
import { createMiddleware } from "hono/factory";
import { AppError } from "../infrastructure/errors.js";

export const errorMiddleware = createMiddleware(async (c, next) => {
  try {
    await next();
  } catch (e) {
    if (e instanceof AppError) {
      return c.json({ error: e.message }, e.status);
    }
    console.error(e);
    return c.json({ error: "Terjadi kesalahan." }, 500);
  }
});
```

- [ ] **Step 10: Write AppError — infrastructure/errors.ts**

```ts
export class AppError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
```

- [ ] **Step 11: Write entry — index.ts**

```ts
import { app } from "./app.js";

export default app;
```

- [ ] **Step 12: Run test to verify it passes**

Run: `npx vitest run apps/api/src/app.test.ts`
Expected: PASS (3 tests)

- [ ] **Step 13: Typecheck**

Run: `npm run typecheck -w apps/api`
Expected: no errors

- [ ] **Step 14: Commit**

```bash
git add apps/api/
git commit -m "feat(api): hono worker skeleton with auth/error middleware"
```

---

## Task 6: Seed script (apps/api/scripts/seed.ts)

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/api/scripts/seed.ts`
- Create: `/home/ghifari/haloguru-student/apps/api/scripts/seed.test.ts`

- [ ] **Step 1: Write the failing test — seed.test.ts**

```ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run apps/api/scripts/seed.test.ts`
Expected: FAIL — module not found

- [ ] **Step 3: Write the implementation — seed.ts**

```ts
import { readFileSync } from "node:fs";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import manifest from "@haloguru-student/seed/manifest.json" with { type: "json" };
import { parseFrontmatter } from "@haloguru-student/seed/scripts/build-manifest.js";

export interface MateriInsert {
  slug: string;
  mapel: string;
  fase: string;
  bab: string;
  urutan: number;
  isi: string;
}

export async function upsertMateri(
  client: SupabaseClient,
  materi: MateriInsert[],
): Promise<void> {
  const { error } = await client.from("materi").upsert(materi, { onConflict: "slug" });
  if (error) throw error;
}

/** Upsert materi + bahan ajar + bank soal. Returns counts. */
export async function seedAll(client: SupabaseClient) {
  const materiRows: MateriInsert[] = [];
  const bahanRows: {
    materi_slug: string;
    judul: string;
    urutan: number;
    isi: string;
    mapel: string;
    fase: string;
  }[] = [];
  const bankRows: { materi_slug: string; topik: string; soal: unknown[] }[] = [];

  for (const m of manifest) {
    const isi = readFileSync(m.file, "utf-8").replace(/^---\n[\s\S]*?\n---\n?/, "");
    materiRows.push({
      slug: m.slug,
      mapel: m.mapel,
      fase: m.fase,
      bab: m.bab,
      urutan: m.urutan,
      isi,
    });
    for (const b of m.bahan) {
      const raw = readFileSync(b.file, "utf-8");
      const body = raw.replace(/^---\n[\s\S]*?\n---\n?/, "");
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
      const raw = readFileSync(m.bank_soal_file, "utf-8");
      const fm = parseFrontmatter(raw);
      const body = raw.replace(/^---\n[\s\S]*?\n---\n?/, "").trim();
      let soal: unknown[] = [];
      try {
        soal = JSON.parse(body);
      } catch (e) {
        console.warn(`bank soal parse failed for ${m.slug}`, e);
      }
      bankRows.push({ materi_slug: m.slug, topik: fm.bab_title ?? m.bab, soal });
    }
  }

  await upsertMateri(client, materiRows);
  // resolve materi id by slug, then bulk upsert bahan + bank soal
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

if (process.argv[1]?.includes("seed")) {
  const url = process.env.SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  if (!url || !key) throw new Error("SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY required");
  const client = createClient(url, key);
  const counts = await seedAll(client);
  console.log(`seed complete: ${JSON.stringify(counts)}`);
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run apps/api/scripts/seed.test.ts`
Expected: PASS (2 tests)

- [ ] **Step 5: Typecheck**

Run: `npm run typecheck -w apps/api`
Expected: no errors

- [ ] **Step 6: Commit**

```bash
git add apps/api/scripts/
git commit -m "feat(seed): idempotent seed script for materi+bahan+bank_soal"
```

---

## Task 7: Root scripts + CI wiring

**Files:**
- Modify: `/home/ghifari/haloguru-student/package.json` (add seed script)

- [ ] **Step 1: Add seed script to root package.json**

Modify the `"scripts"` block to add:

```json
"seed": "tsx apps/api/scripts/seed.ts"
```

- [ ] **Step 2: Verify full test suite passes**

Run: `npm test`
Expected: all tests pass (contracts 8 + seed 3 + api skeleton 3 + seed script 2 = 16)

- [ ] **Step 3: Verify typecheck passes**

Run: `npm run lint`
Expected: no errors

- [ ] **Step 4: Commit**

```bash
git add package.json
git commit -m "chore: wire root seed script"
```

---

## Self-review notes

- **Spec coverage:** §4 data model (Task 4), §7 seed pipeline (Tasks 3, 6), §9 repo structure (Tasks 1-2, 5), §2 keputusan 10/13 (Tasks 2-3, 5).
- **Deliberately deferred to Plan 2:** auth verification (real Supabase JWT), all domain functions (materi/asesmen/mastery/coach/profile/history), Hono routes per §5, AI provider integration (§2 #9).
- **Deliberately deferred to Plan 3:** frontend pages per §6.
- **Type consistency:** `MateriInsert` used in Task 6 seed; `AppEnv` in Task 5; `AppError` in Task 5 error middleware — all defined before use.
- **Note:** `with { type: "json" }` import attribute requires Node ≥ 20.10 / recent tsx — if typecheck complains, fall back to `readFileSync(new URL(...))` for manifest.
