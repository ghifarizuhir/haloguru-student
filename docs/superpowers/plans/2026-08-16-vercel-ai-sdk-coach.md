# Migrasi Coach ke Vercel AI SDK (Multi-Provider) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengganti provider AI REST langsung (Gemini) dengan Vercel AI SDK `generateText` yang mendukung multi-provider (DeepSeek default, Gemini, OpenAI, Anthropic) di fitur coach.

**Architecture:** `infrastructure/ai.ts` menjadi factory `createModel(env)` yang mengembalikan `LanguageModel` AI SDK berdasarkan `AI_PROVIDER`. `domains/coach.ts` memanggil `generateText` langsung (abstraksi `AiProvider` dibuang). `routes/coach.ts` membuat model dari env lalu meneruskannya ke `coachReply(model, input)`. Response tetap non-streaming JSON `{ percakapan_id, reply }`.

**Tech Stack:** Vercel AI SDK (`ai@^7`), `@ai-sdk/openai-compatible` (DeepSeek), `@ai-sdk/google`, `@ai-sdk/openai`, `@ai-sdk/anthropic`, Hono, Cloudflare Workers, vitest.

**Referensi spec:** `docs/superpowers/specs/2026-08-16-vercel-ai-sdk-coach-design.md`

**Versi package yang dipakai (dikonfirmasi via npm, per 2026-08-16):**
- `ai@^7.0.66` — `generateText({ model, instructions, prompt, temperature, maxOutputTokens, maxRetries })` → `{ text, usage: { totalTokens } }`
- `@ai-sdk/openai-compatible@^3.0.30` — `createOpenAICompatible({ name, baseURL, apiKey })`
- `@ai-sdk/google@^4.0.44` — `createGoogleGenerativeAI({ apiKey })`
- `@ai-sdk/openai@^4.0.42` — `createOpenAI({ apiKey })`
- `@ai-sdk/anthropic@^4.0.39` — `createAnthropic({ apiKey })`

Catatan: di `ai@7`, field system prompt bernama **`instructions`** (bukan `system` yang deprecated).

---

## File structure

- `apps/api/package.json` — tambah dependencies AI SDK
- `apps/api/src/infrastructure/supabase.ts` — perluas `SupabaseEnv` dengan field AI
- `apps/api/src/infrastructure/ai.ts` — ganti isi jadi factory `createModel`
- `apps/api/src/infrastructure/ai.test.ts` — tulis ulang test `createModel`
- `apps/api/src/domains/coach.ts` — `coachReply` pakai `generateText`
- `apps/api/src/domains/coach.test.ts` — baru: test `coachReply`
- `apps/api/src/routes/coach.ts` — pakai `createModel`
- `apps/api/src/routes/coach.test.ts` — update mock `../infrastructure/ai.js`
- `apps/api/wrangler.toml` — `AI_PROVIDER = "deepseek"`
- `apps/api/.dev.vars` — tambah `DEEPSEEK_API_KEY=` (isian user)

Semua command test/typecheck dijalankan dari root repo `/home/ghifari/haloguru-student`.

---

## Task 1: Install dependencies AI SDK

**Files:**
- Modify: `apps/api/package.json`

- [ ] **Step 1: Install package**

```bash
npm install -w apps/api ai@^7.0.66 @ai-sdk/openai-compatible@^3.0.30 @ai-sdk/google@^4.0.44 @ai-sdk/openai@^4.0.42 @ai-sdk/anthropic@^4.0.39
```

Expected: npm menambahkan kelima package ke `dependencies` di `apps/api/package.json` tanpa error.

- [ ] **Step 2: Verify**

```bash
node -e "require('/home/ghifari/haloguru-student/node_modules/ai/package.json'); console.log('ai ok')"
```

Expected: `ai ok`. (Atau cukup pastikan `npm ls ai -w apps/api` tidak menampilkan error.)

- [ ] **Step 3: Commit**

```bash
git add apps/api/package.json package-lock.json
git commit -m "deps(api): add vercel ai sdk + provider packages"
```

---

## Task 2: Perluas tipe `SupabaseEnv`

**Files:**
- Modify: `apps/api/src/infrastructure/supabase.ts:3-9`

- [ ] **Step 1: Edit interface**

Ubah blok berikut di `apps/api/src/infrastructure/supabase.ts`:

```ts
export interface SupabaseEnv {
  SUPABASE_URL: string;
  SUPABASE_ANON_KEY: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  AI_PROVIDER?: string;
  DEEPSEEK_API_KEY?: string;
  DEEPSEEK_MODEL?: string;
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
  OPENAI_API_KEY?: string;
  OPENAI_MODEL?: string;
  ANTHROPIC_API_KEY?: string;
  ANTHROPIC_MODEL?: string;
}
```

Catatan: `GEMINI_API_KEY` berubah dari required menjadi optional.

- [ ] **Step 2: Typecheck**

```bash
npm run typecheck -w apps/api
```

Expected: tidak ada error (karena field baru semua optional dan field yang dihapus/diubah tidak dipakai sebagai required di tempat lain selain route coach yang akan diubah di Task 5).

- [ ] **Step 3: Commit**

```bash
git add apps/api/src/infrastructure/supabase.ts
git commit -m "feat(api): extend SupabaseEnv with ai provider env vars"
```

---

## Task 3: Factory `createModel` (TDD)

**Files:**
- Modify: `apps/api/src/infrastructure/ai.ts` (rewrite isi)
- Test: `apps/api/src/infrastructure/ai.test.ts` (rewrite isi)

- [ ] **Step 1: Tulis failing test**

Ganti seluruh isi `apps/api/src/infrastructure/ai.test.ts` dengan:

```ts
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createModel } from "./ai.js";

const mocks = vi.hoisted(() => {
  const deepseekModel = { provider: "deepseek" };
  const googleModel = { provider: "google" };
  const openaiModel = { provider: "openai" };
  const anthropicModel = { provider: "anthropic" };
  return {
    deepseekModel,
    googleModel,
    openaiModel,
    anthropicModel,
    createOpenAICompatible: vi.fn(() => vi.fn(() => deepseekModel)),
    createGoogleGenerativeAI: vi.fn(() => vi.fn(() => googleModel)),
    createOpenAI: vi.fn(() => vi.fn(() => openaiModel)),
    createAnthropic: vi.fn(() => vi.fn(() => anthropicModel)),
  };
});

vi.mock("@ai-sdk/openai-compatible", () => ({
  createOpenAICompatible: mocks.createOpenAICompatible,
}));
vi.mock("@ai-sdk/google", () => ({
  createGoogleGenerativeAI: mocks.createGoogleGenerativeAI,
}));
vi.mock("@ai-sdk/openai", () => ({
  createOpenAI: mocks.createOpenAI,
}));
vi.mock("@ai-sdk/anthropic", () => ({
  createAnthropic: mocks.createAnthropic,
}));

const baseEnv = {
  SUPABASE_URL: "x",
  SUPABASE_ANON_KEY: "x",
  SUPABASE_SERVICE_ROLE_KEY: "x",
};

describe("createModel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("defaults to deepseek when AI_PROVIDER is unset", () => {
    const model = createModel({ ...baseEnv, DEEPSEEK_API_KEY: "dk" });
    expect(model).toBe(mocks.deepseekModel);
    expect(mocks.createOpenAICompatible).toHaveBeenCalledWith({
      name: "deepseek",
      baseURL: "https://api.deepseek.com",
      apiKey: "dk",
    });
  });

  it("selects deepseek provider with custom model", () => {
    const model = createModel({
      ...baseEnv,
      AI_PROVIDER: "deepseek",
      DEEPSEEK_API_KEY: "dk",
      DEEPSEEK_MODEL: "deepseek-reasoner",
    });
    expect(model).toBe(mocks.deepseekModel);
    const provider = mocks.createOpenAICompatible.mock.calls[0][0];
    expect(provider.apiKey).toBe("dk");
    expect(mocks.createOpenAICompatible.mock.results[0].value).toHaveBeenCalledWith("deepseek-reasoner");
  });

  it("selects gemini provider", () => {
    const model = createModel({ ...baseEnv, AI_PROVIDER: "gemini", GEMINI_API_KEY: "gk" });
    expect(model).toBe(mocks.googleModel);
    expect(mocks.createGoogleGenerativeAI).toHaveBeenCalledWith({ apiKey: "gk" });
  });

  it("selects openai provider", () => {
    const model = createModel({ ...baseEnv, AI_PROVIDER: "openai", OPENAI_API_KEY: "ok" });
    expect(model).toBe(mocks.openaiModel);
    expect(mocks.createOpenAI).toHaveBeenCalledWith({ apiKey: "ok" });
  });

  it("selects anthropic provider", () => {
    const model = createModel({ ...baseEnv, AI_PROVIDER: "anthropic", ANTHROPIC_API_KEY: "ak" });
    expect(model).toBe(mocks.anthropicModel);
    expect(mocks.createAnthropic).toHaveBeenCalledWith({ apiKey: "ak" });
  });

  it("throws when the active provider API key is missing", () => {
    expect(() => createModel(baseEnv)).toThrow("DEEPSEEK_API_KEY tidak diatur.");
    expect(() => createModel({ ...baseEnv, AI_PROVIDER: "gemini" })).toThrow("GEMINI_API_KEY tidak diatur.");
  });

  it("throws for unknown provider", () => {
    expect(() => createModel({ ...baseEnv, AI_PROVIDER: "x", DEEPSEEK_API_KEY: "dk" })).toThrow(
      "AI_PROVIDER tidak didukung: x",
    );
  });
});
```

- [ ] **Step 2: Run test, pastikan FAIL**

```bash
npx vitest run apps/api/src/infrastructure/ai.test.ts
```

Expected: FAIL — `createModel` tidak di-export dari `ai.js` (module `createGeminiProvider` masih ada, tidak ada `createModel`).

- [ ] **Step 3: Implement `createModel`**

Ganti seluruh isi `apps/api/src/infrastructure/ai.ts` dengan:

```ts
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";
import type { LanguageModel } from "ai";
import type { SupabaseEnv } from "./supabase.js";

/** Memilih LanguageModel AI SDK berdasarkan AI_PROVIDER (default: deepseek). */
export function createModel(env: SupabaseEnv): LanguageModel {
  const provider = env.AI_PROVIDER ?? "deepseek";
  switch (provider) {
    case "deepseek":
      if (!env.DEEPSEEK_API_KEY) throw new Error("DEEPSEEK_API_KEY tidak diatur.");
      return createOpenAICompatible({
        name: "deepseek",
        baseURL: "https://api.deepseek.com",
        apiKey: env.DEEPSEEK_API_KEY,
      })(env.DEEPSEEK_MODEL ?? "deepseek-chat");
    case "gemini":
      if (!env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY tidak diatur.");
      return createGoogleGenerativeAI({ apiKey: env.GEMINI_API_KEY })(
        env.GEMINI_MODEL ?? "gemini-2.5-flash",
      );
    case "openai":
      if (!env.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY tidak diatur.");
      return createOpenAI({ apiKey: env.OPENAI_API_KEY })(
        env.OPENAI_MODEL ?? "gpt-4o-mini",
      );
    case "anthropic":
      if (!env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY tidak diatur.");
      return createAnthropic({ apiKey: env.ANTHROPIC_API_KEY })(
        env.ANTHROPIC_MODEL ?? "claude-3-5-haiku-latest",
      );
    default:
      throw new Error(`AI_PROVIDER tidak didukung: ${provider}`);
  }
}
```

- [ ] **Step 4: Run test, pastikan PASS**

```bash
npx vitest run apps/api/src/infrastructure/ai.test.ts
```

Expected: PASS (7 tests).

- [ ] **Step 5: Commit**

```bash
git add apps/api/src/infrastructure/ai.ts apps/api/src/infrastructure/ai.test.ts
git commit -m "feat(api): createModel factory with multi-provider support"
```

---

## Task 4: `coachReply` pakai `generateText` (TDD)

**Files:**
- Modify: `apps/api/src/domains/coach.ts:1-57`
- Test: `apps/api/src/domains/coach.test.ts` (baru)

- [ ] **Step 1: Tulis failing test**

Buat file `apps/api/src/domains/coach.test.ts`:

```ts
import { describe, expect, it, vi } from "vitest";
import { coachReply } from "./coach.js";

const mocks = vi.hoisted(() => ({
  generateText: vi.fn(),
}));

vi.mock("ai", () => ({ generateText: mocks.generateText }));

describe("coachReply", () => {
  it("calls generateText with system, prompt, settings and returns trimmed reply + tokens", async () => {
    mocks.generateText.mockResolvedValue({ text: "  Halo, ayo belajar!  ", usage: { totalTokens: 12 } });
    const model = {};
    const out = await coachReply(model as any, {
      pertanyaan: "Apa itu foton?",
      konteks: { label: "Fisika", content: "Foton adalah partikel cahaya." },
      riwayat: [
        { peran: "siswa", isi: "Halo" },
        { peran: "sobat", isi: "Hai" },
      ],
    });
    expect(out).toEqual({ reply: "Halo, ayo belajar!", tokens: 12 });
    const args = mocks.generateText.mock.calls[0][0];
    expect(args.model).toBe(model);
    expect(args.instructions).toContain("Kamu adalah Sobat");
    expect(args.temperature).toBe(0.4);
    expect(args.maxOutputTokens).toBe(1024);
    expect(args.maxRetries).toBe(2);
    expect(args.prompt).toContain("Konteks materi: Fisika");
    expect(args.prompt).toContain("Foton adalah partikel cahaya.");
    expect(args.prompt).toContain("Riwayat percakapan:");
    expect(args.prompt).toContain("<<<Apa itu foton?>>>");
  });

  it("throws on empty reply", async () => {
    mocks.generateText.mockResolvedValue({ text: "   ", usage: { totalTokens: 3 } });
    await expect(
      coachReply({} as any, { pertanyaan: "x", konteks: { label: "", content: "" } }),
    ).rejects.toThrow("AI mengembalikan jawaban kosong.");
  });

  it("defaults tokens to 0 when usage is missing", async () => {
    mocks.generateText.mockResolvedValue({ text: "ok", usage: undefined });
    const out = await coachReply({} as any, { pertanyaan: "x", konteks: { label: "", content: "" } });
    expect(out.tokens).toBe(0);
  });
});
```

- [ ] **Step 2: Run test, pastikan FAIL**

```bash
npx vitest run apps/api/src/domains/coach.test.ts
```

Expected: FAIL — `coachReply` saat ini menerima `provider: AiProvider` dan memanggil `provider.chat(...)`, bukan `generateText`; assert akan gagal / type error di test (`model` tidak cocok dengan `AiProvider`).

- [ ] **Step 3: Implement `coachReply`**

Ubah `apps/api/src/domains/coach.ts`:

1. Ganti import (baris 1-3):

```ts
import type { SupabaseClient } from "@supabase/supabase-js";
import { generateText } from "ai";
import type { LanguageModel } from "ai";
import { AppError } from "../infrastructure/errors.js";
```

2. Ganti fungsi `coachReply` (baris 44-57) menjadi:

```ts
/** Scoped coach reply — AI answers only from the bahan ajar context. */
export async function coachReply(
  model: LanguageModel,
  { pertanyaan, konteks, riwayat }: CoachReplyInput,
) {
  const riwayatText = (riwayat ?? [])
    .slice(-10)
    .map((m) => `${m.peran === "siswa" ? "Siswa" : "Sobat"}: ${m.isi}`)
    .join("\n");

  const prompt = `Konteks materi: ${konteks.label}\n\n${konteks.content}\n\n${
    riwayatText ? `Riwayat percakapan:\n${riwayatText}\n\n` : ""
  }Pertanyaan siswa: <<<${pertanyaan}>>>`;

  const { text, usage } = await generateText({
    model,
    instructions: SYSTEM_PROMPT,
    prompt,
    temperature: 0.4,
    maxOutputTokens: 1024,
    maxRetries: 2,
  });
  const reply = text.trim();
  if (!reply) {
    throw new Error("AI mengembalikan jawaban kosong.");
  }
  return { reply, tokens: usage?.totalTokens ?? 0 };
}
```

Jangan ubah `SYSTEM_PROMPT`, `buildCoachContext`, atau `CoachContext`/`CoachReplyInput`.

- [ ] **Step 4: Run test, pastikan PASS**

```bash
npx vitest run apps/api/src/domains/coach.test.ts
```

Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add apps/api/src/domains/coach.ts apps/api/src/domains/coach.test.ts
git commit -m "feat(api): coachReply uses ai sdk generateText"
```

---

## Task 5: Route coach pakai `createModel`

**Files:**
- Modify: `apps/api/src/routes/coach.ts:4,51-52`

- [ ] **Step 1: Edit route**

1. Ubah import baris 4:

```ts
import { createModel } from "../infrastructure/ai.js";
```

2. Ganti baris 51-52 (yang membangun provider):

```ts
  const model = createModel(c.env);
  let reply: string;
  let tokens: number;
  try {
    const out = await coachReply(model, {
```

3. Baris 56-61 (`coachReply(provider, {` → `coachReply(model, {`) dan sisanya tidak berubah.

Hasil akhir blok tersebut:

```ts
  const model = createModel(c.env);
  let reply: string;
  let tokens: number;
  try {
    const out = await coachReply(model, {
      pertanyaan,
      konteks: konteks ?? { label: "", content: "" },
      riwayat,
    });
    reply = out.reply;
    tokens = out.tokens;
  } catch {
    return c.json({ error: "Sobat belum bisa menjawab. Coba lagi." }, 502);
  }
```

Hapus baris `const model = c.env.GEMINI_MODEL ?? "gemini-2.5-flash";` dan `const provider = createGeminiProvider(...)`.

- [ ] **Step 2: Typecheck**

```bash
npm run typecheck -w apps/api
```

Expected: PASS. (Route test mungkin error karena mock `createGeminiProvider` — itu ditangani di Task 6.)

- [ ] **Step 3: Update mock di route test**

Di `apps/api/src/routes/coach.test.ts`, ganti mock `../infrastructure/ai.js` (baris 13-15):

```ts
vi.mock("../infrastructure/ai.js", () => ({
  createModel: vi.fn().mockReturnValue({ provider: "deepseek" }),
}));
```

`TEST_ENV` (baris 57-63) tidak perlu diubah (field SupabaseEnv baru semuanya optional).

- [ ] **Step 4: Run route test**

```bash
npx vitest run apps/api/src/routes/coach.test.ts
```

Expected: PASS (semua case route).

- [ ] **Step 5: Commit**

```bash
git add apps/api/src/routes/coach.ts apps/api/src/routes/coach.test.ts
git commit -m "feat(api): coach route uses createModel from ai sdk"
```

---

## Task 6: Konfigurasi env (wrangler.toml + .dev.vars)

**Files:**
- Modify: `apps/api/wrangler.toml`
- Modify: `apps/api/.dev.vars` (TIDAK di-commit — gitignored)

- [ ] **Step 1: Update `wrangler.toml`**

Ubah `[vars]` menjadi:

```toml
[vars]
AI_PROVIDER = "deepseek"
GEMINI_MODEL = "gemini-2.5-flash"
```

(`AI_PROVIDER` berubah dari `gemini` ke `deepseek`.)

- [ ] **Step 2: Update `.dev.vars`**

Pastikan ada baris di `apps/api/.dev.vars` (tambahkan `DEEPSEEK_API_KEY=` jika belum ada; biarkan kosong agar user mengisinya):

```bash
DEEPSEEK_API_KEY=
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
```

Tidak di-commit. User harus mengisi `DEEPSEEK_API_KEY` sebelum menjalankan `npm run dev`.

- [ ] **Step 3: Commit (hanya wrangler.toml)**

```bash
git add apps/api/wrangler.toml
git commit -m "chore(api): default AI_PROVIDER to deepseek"
```

---

## Task 7: Verifikasi penuh

**Files:**
- Tidak ada file baru

- [ ] **Step 1: Jalankan semua test API**

```bash
npx vitest run apps/api
```

Expected: PASS semua (termasuk `ai.test.ts`, `coach.test.ts` domain & route, `auth.test.ts`, dll).

- [ ] **Step 2: Jalankan typecheck seluruh workspace**

```bash
npm run typecheck
```

Expected: PASS (apps/api dan apps/web).

- [ ] **Step 3: Jalankan seluruh test monorepo**

```bash
npm test
```

Expected: PASS.

- [ ] **Step 4: Cek git status bersih**

```bash
git status --short
```

Expected: tidak ada perubahan tertinggal selain `apps/api/.dev.vars` (gitignored, tidak tampil).

---

## Self-review plan vs spec

- Spec "Env vars" → Task 2 (SupabaseEnv) + Task 6 (wrangler.toml/.dev.vars). ✓
- Spec "Dependencies baru" → Task 1. ✓
- Spec "infrastructure/ai.ts jadi createModel" → Task 3. ✓
- Spec "domains/coach.ts panggil generateText" → Task 4. ✓
- Spec "routes/coach.ts pakai createModel" → Task 5. ✓
- Spec "Error handling 502 tidak berubah" → Task 5 (catch tetap 502). ✓
- Spec "Testing" → Task 3/4/5 (ai.test.ts rewrite, coach.test.ts baru, route test update). ✓
- Spec "wrangler.toml AI_PROVIDER → deepseek" → Task 6. ✓
- Non-goal streaming & perubahan kontrak API → tidak ada task, sesuai spec. ✓

Tidak ada placeholder/TBD; tipe dan nama fungsi konsisten antar task (`createModel`, `coachReply(model, ...)`, `generateText`, `instructions`, `usage?.totalTokens`).