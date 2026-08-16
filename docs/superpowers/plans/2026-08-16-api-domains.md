# haloguru-student API Implementation Plan (Plan 2/3)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete Hono API for haloguru-student: real Supabase JWT auth, domain modules (materi, asesmen, mastery, coach, profile, history), all routes from spec §5, and the Gemini scoped-retrieval Sobat coach.

**Architecture:** Hono Worker with typed `AppEnv` (Bindings + Variables). Per-request RLS-scoped Supabase client (`req.supabase`) for reads; service-role client (`getSupabase(env)`) for writes to `asesmen_taken`/`mastery_snapshot`/`coach_riwayat` (no INSERT policies — server-only, mirrors haloguru's anti-forge pattern) and for reading `bank_soal` (answer keys must never reach the browser; `toPublicQuestion` strips them). AI via direct Gemini REST fetch (no SDK — worker-safe) wrapped in a provider factory with retry + token counting.

**Tech Stack:** Hono 4, @supabase/supabase-js 2, zod (contracts), vitest 4, Cloudflare Workers.

**Spec:** `docs/superpowers/specs/2026-08-16-haloguru-student-design.md` §5 (routes), §4 (data model).
**Depends on:** Plan 1 (foundation) — committed: contracts, migration 0001, api skeleton, seed script.

**Deferred to Plan 3:** frontend (apps/web). Deferred post-MVP: rate limiting per-user, essay questions (seed has none), payment/subscription (app is free-first).

**Decision recorded (from Plan 1 final review):** `asesmen_taken`/`mastery_snapshot`/`coach_riwayat` writes go through service-role (RLS has select-only owner policies on the first two; coach has owner-insert only). Reads use the RLS-scoped client.

---

## Task 1: Env bindings + Supabase infrastructure + real auth middleware

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/api/src/infrastructure/supabase.ts`
- Modify: `/home/ghifari/haloguru-student/apps/api/src/middleware/auth.ts`
- Modify: `/home/ghifari/haloguru-student/apps/api/src/app.ts` (AppEnv)
- Modify: `/home/ghifari/haloguru-student/apps/api/wrangler.toml`
- Test: `/home/ghifari/haloguru-student/apps/api/src/middleware/auth.test.ts`

- [ ] **Step 1: Write the failing test — middleware/auth.test.ts**

```ts
import { describe, expect, it, vi } from "vitest";
import { createAuthMiddleware } from "./auth.js";

vi.mock("../infrastructure/supabase.js", () => ({
  createScopedClient: vi.fn(() => ({ mark: "scoped" })),
}));

function makeEnv() {
  return {
    SUPABASE_URL: "https://fake.supabase.co",
    SUPABASE_ANON_KEY: "anon-key",
    SUPABASE_SERVICE_ROLE_KEY: "svc-key",
    GEMINI_API_KEY: "gemini-key",
  };
}

describe("auth middleware", () => {
  it("rejects missing Authorization header", async () => {
    const auth = createAuthMiddleware({ verifyUser: async () => null });
    const next = vi.fn();
    const c: any = {
      req: { header: () => undefined },
      env: makeEnv(),
      json: (body: unknown, status: number) => ({ status, body }),
      set: vi.fn(),
    };
    const res = await auth(c, next);
    expect(res.status).toBe(401);
    expect((res as any).body).toEqual({ error: "Tidak terautentikasi." });
    expect(next).not.toHaveBeenCalled();
  });

  it("rejects malformed bearer token", async () => {
    const auth = createAuthMiddleware({ verifyUser: async () => null });
    const next = vi.fn();
    const c: any = {
      req: { header: () => "Basic abc" },
      env: makeEnv(),
      json: (body: unknown, status: number) => ({ status, body }),
      set: vi.fn(),
    };
    const res = await auth(c, next);
    expect(res.status).toBe(401);
  });

  it("rejects when token verification fails", async () => {
    const auth = createAuthMiddleware({ verifyUser: async () => null });
    const next = vi.fn();
    const c: any = {
      req: { header: () => "Bearer bad-token" },
      env: makeEnv(),
      json: (body: unknown, status: number) => ({ status, body }),
      set: vi.fn(),
    };
    const res = await auth(c, next);
    expect(res.status).toBe(401);
  });

  it("sets userId + supabase on success and calls next", async () => {
    const auth = createAuthMiddleware({
      verifyUser: async () => ({ id: "user-123" }),
    });
    const next = vi.fn();
    const c: any = {
      req: { header: () => "Bearer good-token" },
      env: makeEnv(),
      json: (body: unknown, status: number) => ({ status, body }),
      set: vi.fn(),
    };
    const res = await auth(c, next);
    expect(res).toBeUndefined();
    expect(c.set).toHaveBeenCalledWith("userId", "user-123");
    expect(c.set).toHaveBeenCalledWith("supabase", expect.anything());
    expect(next).toHaveBeenCalledTimes(1);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run apps/api/src/middleware/auth.test.ts`
Expected: FAIL — `createAuthMiddleware is not a function`

- [ ] **Step 3: Write infrastructure/supabase.ts**

```ts
import { createClient, SupabaseClient } from "@supabase/supabase-js";

export interface SupabaseEnv {
  SUPABASE_URL: string;
  SUPABASE_ANON_KEY: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
}

/** RLS-scoped client for the current user's JWT. Reads respect RLS policies. */
export function createScopedClient(env: SupabaseEnv, token: string): SupabaseClient {
  return createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Service-role client — bypasses RLS. Used ONLY for: bank_soal reads (answer
 *  keys), and writes to asesmen_taken/mastery_snapshot/coach_riwayat (server-
 *  computed rows must not be forgeable by a direct browser insert). */
export function createServiceClient(env: SupabaseEnv): SupabaseClient {
  return createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
```

- [ ] **Step 4: Write the implementation — middleware/auth.ts**

```ts
import { createMiddleware } from "hono/factory";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createScopedClient, type SupabaseEnv } from "../infrastructure/supabase.js";

export type UserInfo = { id: string } | null;

export interface AuthDeps {
  /** Verify the JWT and return the user id (or null). Injectable for tests. */
  verifyUser: (env: SupabaseEnv, token: string) => Promise<UserInfo>;
}

export function createAuthMiddleware(deps: AuthDeps) {
  return createMiddleware<{
    Bindings: SupabaseEnv;
    Variables: { userId: string; supabase: SupabaseClient };
  }>(async (c, next) => {
    const auth = c.req.header("Authorization");
    if (!auth?.startsWith("Bearer ")) {
      return c.json({ error: "Tidak terautentikasi." }, 401);
    }
    const token = auth.slice("Bearer ".length).trim();
    if (!token) {
      return c.json({ error: "Tidak terautentikasi." }, 401);
    }
    const user = await deps.verifyUser(c.env, token);
    if (!user) {
      return c.json({ error: "Tidak terautentikasi." }, 401);
    }
    c.set("userId", user.id);
    c.set("supabase", createScopedClient(c.env, token));
    await next();
  });
}

/** Real Supabase JWT verification via getUser(token). */
export async function verifyUserWithSupabase(
  env: SupabaseEnv,
  token: string,
): Promise<UserInfo> {
  const client = createScopedClient(env, token);
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user) return null;
  return { id: data.user.id };
}

/** Default middleware wired to real verification. */
export const authMiddleware = createAuthMiddleware({ verifyUser: verifyUserWithSupabase });
```

- [ ] **Step 5: Update app.ts — typed AppEnv**

Replace the file with:

```ts
import { Hono } from "hono";
import { cors } from "hono/cors";
import type { SupabaseClient } from "@supabase/supabase-js";
import { authMiddleware } from "./middleware/auth.js";
import { errorMiddleware, errorHandler } from "./middleware/error.js";
import { healthRoute } from "./routes/health.js";
import type { SupabaseEnv } from "./infrastructure/supabase.js";

export type AppEnv = {
  Bindings: SupabaseEnv;
  Variables: {
    userId: string;
    supabase: SupabaseClient;
  };
};

export const app = new Hono<AppEnv>();

app.use("/api/*", cors());
app.onError(errorHandler);
app.use("/api/*", errorMiddleware);
app.use("/api/*", authMiddleware);

app.route("/health", healthRoute);
```

- [ ] **Step 6: Update wrangler.toml**

```toml
name = "haloguru-student-api"
main = "src/index.ts"
compatibility_date = "2025-06-01"

[vars]
AI_PROVIDER = "gemini"
GEMINI_MODEL = "gemini-2.5-flash"
```

Note: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY` are injected as Cloudflare secrets (`wrangler secret put`) — never commit real keys.

- [ ] **Step 7: Run test to verify it passes**

Run: `npx vitest run apps/api/src/middleware/auth.test.ts`
Expected: PASS (4 tests)

- [ ] **Step 8: Typecheck + full suite**

Run: `npm run typecheck -w apps/api && npm test`
Expected: both clean (skeleton tests still pass — app.request without token now goes through real auth, which calls getUser → will attempt network in tests. If `app.test.ts` 401/404 tests start hitting real network, they still pass (fake token → verification fails → 401; the 404 test sends "Bearer fake" → verifyUser fails → 401 instead of 404!). **Fix `app.test.ts`**: the 404 test must now expect 401 for `/api/nope` (auth runs before routing). Update that test: rename to "responds 401 on unknown protected route without valid token". Keep the health test unchanged.)

- [ ] **Step 9: Commit**

```bash
git add apps/api/src/infrastructure/supabase.ts apps/api/src/middleware/auth.ts apps/api/src/middleware/auth.test.ts apps/api/src/app.ts apps/api/src/app.test.ts apps/api/wrangler.toml
git commit -m "feat(api): real supabase jwt auth + typed env bindings"
```

---

## Task 2: Materi domain + router

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/api/src/domains/materi.ts`
- Create: `/home/ghifari/haloguru-student/apps/api/src/routes/materi.ts`
- Test: `/home/ghifari/haloguru-student/apps/api/src/domains/materi.test.ts`
- Test: `/home/ghifari/haloguru-student/apps/api/src/routes/materi.test.ts`

- [ ] **Step 1: Write the failing domain test — domains/materi.test.ts**

```ts
import { describe, expect, it, vi } from "vitest";
import { listMateri, getMateriDetail, listBahanAjar, getBahanAjar } from "./materi.js";
import { AppError } from "../infrastructure/errors.js";

function mockClient(overrides: Record<string, unknown> = {}) {
  const base = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
    data: null as any,
    error: null,
    ...overrides,
  };
  const from = vi.fn().mockReturnValue(base);
  return { supabase: { from } as any, base };
}

const MATERI_ROW = {
  id: "m1", slug: "fisika-fluida", mapel: "Fisika", fase: "Fase F",
  bab: "Fluida Statis dan Dinamis", urutan: 1, isi: "# Fluida", created_at: "2026-01-01",
};

describe("materi domain", () => {
  it("lists materi with mapel filter", async () => {
    const { supabase, base } = mockClient();
    base.select.mockResolvedValue({ data: [MATERI_ROW], error: null });
    const rows = await listMateri(supabase, { mapel: "Fisika" });
    expect(rows).toHaveLength(1);
    expect(rows[0].slug).toBe("fisika-fluida");
    expect(base.eq).toHaveBeenCalledWith("mapel", "Fisika");
  });

  it("returns empty list on no rows", async () => {
    const { supabase, base } = mockClient();
    base.select.mockResolvedValue({ data: [], error: null });
    const rows = await listMateri(supabase, {});
    expect(rows).toEqual([]);
  });

  it("throws AppError 404 when materi not found", async () => {
    const { supabase, base } = mockClient();
    base.select.mockResolvedValue({ data: null, error: null });
    await expect(getMateriDetail(supabase, "nope")).rejects.toThrow(AppError);
    await expect(getMateriDetail(supabase, "nope")).rejects.toThrow("Materi tidak ditemukan.");
  });

  it("returns materi detail with bahan list", async () => {
    const { supabase, base } = mockClient();
    const bahan = [{ id: "b1", judul: "Efek Fotolistrik", urutan: 1 }];
    base.select.mockResolvedValueOnce({ data: MATERI_ROW, error: null });
    base.select.mockResolvedValueOnce({ data: bahan, error: null });
    const detail = await getMateriDetail(supabase, "m1");
    expect(detail.materi.bab).toBe("Fluida Statis dan Dinamis");
    expect(detail.bahan).toHaveLength(1);
  });

  it("lists bahan ajar for a materi", async () => {
    const { supabase, base } = mockClient();
    base.select.mockResolvedValue({ data: [{ id: "b1", judul: "X", urutan: 2 }], error: null });
    const rows = await listBahanAjar(supabase, "m1");
    expect(rows[0].urutan).toBe(2);
  });

  it("returns bahan detail without isi in summary", async () => {
    const { supabase, base } = mockClient();
    base.select.mockResolvedValue({ data: { id: "b1", judul: "X", isi: "# X", mapel: "Fisika", fase: "Fase F" }, error: null });
    const b = await getBahanAjar(supabase, "b1");
    expect(b.isi).toContain("# X");
    expect(b.mapel).toBe("Fisika");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run apps/api/src/domains/materi.test.ts`
Expected: FAIL — module not found

- [ ] **Step 3: Write the domain — domains/materi.ts**

```ts
import type { SupabaseClient } from "@supabase/supabase-js";
import { AppError } from "../infrastructure/errors.js";
import { materiSchema, bahanAjarSchema } from "@haloguru-student/contracts";

export interface MateriListQuery {
  mapel?: string;
  fase?: string;
}

const MATERI_SUMMARY = "id, slug, mapel, fase, bab, urutan";
const BAHAN_SUMMARY = "id, judul, urutan";

export async function listMateri(
  client: SupabaseClient,
  q: MateriListQuery = {},
): Promise<unknown[]> {
  let builder = client.from("materi").select(MATERI_SUMMARY);
  if (q.mapel) builder = builder.eq("mapel", q.mapel);
  if (q.fase) builder = builder.eq("fase", q.fase);
  builder = builder.order("mapel").order("urutan");
  const { data, error } = await builder;
  if (error) throw new Error(error.message);
  return (data ?? []).map((r: any) => materiSchema.parse(r));
}

export async function getMateriDetail(client: SupabaseClient, id: string) {
  const { data, error } = await client
    .from("materi")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw new AppError(404, "Materi tidak ditemukan.");
  const materi = materiSchema.parse(data);
  const { data: bahan, error: bErr } = await client
    .from("bahan_ajar")
    .select(BAHAN_SUMMARY)
    .eq("materi_id", id)
    .order("urutan");
  if (bErr) throw new Error(bErr.message);
  return { materi, bahan: (bahan ?? []).map((b: any) => bahanAjarSchema.parse(b)) };
}

export async function listBahanAjar(client: SupabaseClient, materiId: string) {
  const { data, error } = await client
    .from("bahan_ajar")
    .select(BAHAN_SUMMARY)
    .eq("materi_id", materiId)
    .order("urutan");
  if (error) throw new Error(error.message);
  return (data ?? []).map((b: any) => bahanAjarSchema.parse(b));
}

export async function getBahanAjar(client: SupabaseClient, id: string) {
  const { data, error } = await client
    .from("bahan_ajar")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw new AppError(404, "Bahan ajar tidak ditemukan.");
  return bahanAjarSchema.parse(data);
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run apps/api/src/domains/materi.test.ts`
Expected: PASS (6 tests)

- [ ] **Step 5: Write the router test — routes/materi.test.ts**

```ts
import { describe, expect, it } from "vitest";
import { app } from "../app.js";
import { AppError } from "../infrastructure/errors.js";

// The default authMiddleware calls Supabase over network. For route tests we
// build a test app with auth stubbed via dependency injection.
import { createAuthMiddleware } from "../middleware/auth.js";
import { Hono } from "hono";
import { errorMiddleware, errorHandler } from "../middleware/error.js";
import { materiRoute } from "./materi.js";

function testApp() {
  const t = new Hono();
  t.onError(errorHandler);
  t.use("*", errorMiddleware);
  t.use(
    "*",
    createAuthMiddleware({ verifyUser: async () => ({ id: "user-1" }) }),
  );
  t.route("/api/materi", materiRoute);
  return t;
}

describe("materi router", () => {
  it("requires auth", async () => {
    const res = await app.request("/api/materi");
    expect(res.status).toBe(401);
  });

  it("returns materi list", async () => {
    const t = testApp();
    const res = await t.request("/api/materi", { headers: { Authorization: "Bearer x" } });
    expect(res.status).toBe(200);
  });
});
```

Note: this test verifies routing + auth wiring; the domain-level queries hit a real Supabase URL only if a route actually runs a query. For the list route with no mock, the request WILL attempt a DB call. To avoid network: `vi.mock` the domain module before the route test. Simplest robust approach — add to the top of routes/materi.test.ts:

```ts
vi.mock("../domains/materi.js", () => ({
  listMateri: vi.fn().mockResolvedValue([{ id: "m1", slug: "x", mapel: "Fisika", fase: "Fase F", bab: "B", urutan: 1 }]),
  getMateriDetail: vi.fn().mockResolvedValue({ materi: { id: "m1" }, bahan: [] }),
  getBahanAjar: vi.fn().mockResolvedValue({ id: "b1", judul: "X", isi: "# X" }),
}));
```

(Add the `vi` import and this mock block — adjust `listMateri` import in testApp accordingly.)

- [ ] **Step 6: Write the router — routes/materi.ts**

```ts
import { Hono } from "hono";
import { AppError } from "../infrastructure/errors.js";
import { listMateri, getMateriDetail, getBahanAjar } from "../domains/materi.js";

export const materiRoute = new Hono<AppEnv>();

materiRoute.get("/", async (c) => {
  try {
    const mapel = typeof c.req.query("mapel") === "string" ? c.req.query("mapel") : undefined;
    const fase = typeof c.req.query("fase") === "string" ? c.req.query("fase") : undefined;
    const rows = await listMateri(c.var.supabase, { mapel, fase });
    return c.json({ data: rows });
  } catch (e) {
    return c.json({ error: (e as Error).message }, 500);
  }
});

materiRoute.get("/:id", async (c) => {
  try {
    const detail = await getMateriDetail(c.var.supabase, c.req.param("id"));
    return c.json(detail);
  } catch (e) {
    if (e instanceof AppError) return c.json({ error: e.message }, e.status);
    return c.json({ error: "Terjadi kesalahan." }, 500);
  }
});

materiRoute.get("/:id/bahan", async (c) => {
  try {
    const list = await listBahanAjar(c.var.supabase, c.req.param("id"));
    return c.json({ data: list });
  } catch (e) {
    return c.json({ error: (e as Error).message }, 500);
  }
});

materiRoute.get("/bahan/:bahanId", async (c) => {
  try {
    const b = await getBahanAjar(c.var.supabase, c.req.param("bahanId"));
    return c.json(b);
  } catch (e) {
    if (e instanceof AppError) return c.json({ error: e.message }, e.status);
    return c.json({ error: "Terjadi kesalahan." }, 500);
  }
});
```

Note: `AppEnv` type import at top: `import type { AppEnv } from "../app.js";` (add it — the snippet above omits it; the engineer must include `import type { AppEnv } from "../app.js";`).

IMPORTANT ROUTE ORDER: `/bahan/:bahanId` must be registered BEFORE `/:id` — otherwise `/bahan/x` matches `/:id`. In the file, put the `/bahan/:bahanId` route definition before the `/:id` route. The code above has them in a confusing order — the implementer must order: `/`, then `/bahan/:bahanId`, then `/:id`, then `/:id/bahan`.

- [ ] **Step 7: Mount the router in app.ts**

Add after `app.route("/health", healthRoute);`:

```ts
import { materiRoute } from "./routes/materi.js";
app.route("/api/materi", materiRoute);
```

- [ ] **Step 8: Run tests**

Run: `npx vitest run apps/api/src/domains/materi.test.ts apps/api/src/routes/materi.test.ts`
Expected: PASS (6 + 3)

- [ ] **Step 9: Typecheck**

Run: `npm run typecheck -w apps/api`
Expected: clean

- [ ] **Step 10: Commit**

```bash
git add apps/api/src/domains/materi.ts apps/api/src/domains/materi.test.ts apps/api/src/routes/materi.ts apps/api/src/routes/materi.test.ts apps/api/src/app.ts
git commit -m "feat(api): materi domain + routes (list, detail, bahan)"
```

---

## Task 3: Asesmen grading domain (pure)

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/api/src/domains/asesmen.ts`
- Test: `/home/ghifari/haloguru-student/apps/api/src/domains/asesmen.test.ts`

- [ ] **Step 1: Write the failing test — domains/asesmen.test.ts**

```ts
import { describe, expect, it } from "vitest";
import { gradeSubmission, assignQuestionNumbers } from "./asesmen.js";

const Q = {
  pilihan_ganda: {
    question_number: 1, jenis_soal: "pilihan_ganda",
    question_text: "P = ?", options: { A: "ρgh", B: "ρh" }, correct_answer: "A",
  },
  pgk: {
    question_number: 2, jenis_soal: "pilihan_ganda_kompleks",
    question_text: "Pernyataan BENAR:", options: { A: "x", B: "y", C: "z" },
    correct_answers: ["A", "B"],
  },
};

describe("gradeSubmission", () => {
  it("scores a correct MCQ", () => {
    const r = gradeSubmission([Q.pilihan_ganda], { "1": "A" });
    expect(r.score).toBe(1);
    expect(r.max_score).toBe(1);
  });

  it("scores an incorrect MCQ as 0", () => {
    const r = gradeSubmission([Q.pilihan_ganda], { "1": "B" });
    expect(r.score).toBe(0);
  });

  it("scores a missing answer as 0", () => {
    const r = gradeSubmission([Q.pilihan_ganda], {});
    expect(r.score).toBe(0);
  });

  it("scores a PGK with exact set match", () => {
    const r = gradeSubmission([Q.pgk], { "2": ["A", "B"] });
    expect(r.score).toBe(1);
  });

  it("scores a PGK with out-of-order set", () => {
    const r = gradeSubmission([Q.pgk], { "2": ["B", "A"] });
    expect(r.score).toBe(1);
  });

  it("scores a PGK missing one option as 0", () => {
    const r = gradeSubmission([Q.pgk], { "2": ["A"] });
    expect(r.score).toBe(0);
  });

  it("scores a PGK with comma-string answer", () => {
    const r = gradeSubmission([Q.pgk], { "2": "A,B" });
    expect(r.score).toBe(1);
  });

  it("handles mixed question set", () => {
    const r = gradeSubmission([Q.pilihan_ganda, Q.pgk], { "1": "A", "2": ["A", "B"] });
    expect(r.score).toBe(2);
    expect(r.max_score).toBe(2);
  });
});

describe("assignQuestionNumbers", () => {
  it("assigns 1-based numbers to raw seed questions", () => {
    const raw = [
      { jenis_soal: "pilihan_ganda", question_text: "q1", options: {}, correct_answer: "A" },
      { jenis_soal: "pilihan_ganda", question_text: "q2", options: {}, correct_answer: "B" },
    ];
    const out = assignQuestionNumbers(raw);
    expect(out[0].question_number).toBe(1);
    expect(out[1].question_number).toBe(2);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run apps/api/src/domains/asesmen.test.ts`
Expected: FAIL — module not found

- [ ] **Step 3: Write the implementation — domains/asesmen.ts**

```ts
export interface GradeResult {
  score: number;
  max_score: number;
}

function isMcq(q: any): boolean {
  return q && typeof q.options === "object" && typeof q.correct_answer === "string";
}

/** PGK: multi-answer complex MCQ (correct_answers: string[]). */
function isPgk(q: any): boolean {
  return q && Array.isArray(q.correct_answers);
}

function parseOptionSet(given: unknown): Set<string> {
  if (Array.isArray(given)) {
    return new Set(given.map((s) => String(s).trim()).filter((s) => s.length > 0));
  }
  if (typeof given !== "string") return new Set();
  return new Set(
    given.split(",").map((s) => s.trim()).filter((s) => s.length > 0),
  );
}

function setsEqual(a: Set<string>, b: Set<string>): boolean {
  if (a.size !== b.size) return false;
  for (const v of a) if (!b.has(v)) return false;
  return true;
}

export function objectiveScore(questions: any[], answers: Record<string, unknown>): number {
  let score = 0;
  for (const q of questions) {
    const given = answers[String(q.question_number)];
    if (isMcq(q)) {
      if (typeof given === "string" && given.trim() === q.correct_answer) score += 1;
    } else if (isPgk(q)) {
      const givenSet = parseOptionSet(given);
      const correctSet = new Set(
        q.correct_answers.map((s: unknown) => String(s ?? "").trim()).filter((s: string) => s.length > 0),
      );
      if (givenSet.size > 0 && setsEqual(givenSet, correctSet)) score += 1;
    }
  }
  return score;
}

/** Score a submission. All seed questions are MCQ or PGK — max = question count. */
export function gradeSubmission(questions: any[], answers: Record<string, unknown>): GradeResult {
  return {
    score: objectiveScore(questions, answers),
    max_score: questions.length,
  };
}

/** Seed bank_soal JSON has no question_number — assign 1-based indexes at serve time. */
export function assignQuestionNumbers(questions: any[]): any[] {
  return (Array.isArray(questions) ? questions : []).map((q, i) => ({
    ...q,
    question_number: i + 1,
  }));
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run apps/api/src/domains/asesmen.test.ts`
Expected: PASS (10 tests)

- [ ] **Step 5: Typecheck + commit**

```bash
git add apps/api/src/domains/asesmen.ts apps/api/src/domains/asesmen.test.ts
git commit -m "feat(api): asesmen grading domain (MCQ + PGK) with question numbering"
```

---

## Task 4: Asesmen serve + submit domain

**Files:**
- Modify: `/home/ghifari/haloguru-student/apps/api/src/domains/asesmen.ts` (add serve/submit)
- Modify: `/home/ghifari/haloguru-student/apps/api/src/domains/asesmen.test.ts`
- Create: `/home/ghifari/haloguru-student/apps/api/src/domains/mastery.ts`
- Test: `/home/ghifari/haloguru-student/apps/api/src/domains/mastery.test.ts`

- [ ] **Step 1: Write failing tests — append to domains/asesmen.test.ts**

```ts
import { serveAsesmen, submitAsesmen } from "./asesmen.js";
import { buildMasterySnapshot, bandForPct } from "./mastery.js";

function svcClient() {
  const from = vi.fn().mockReturnValue({
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    insert: vi.fn().mockResolvedValue({ data: [{ id: "taken-1" }], error: null }),
    maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
  });
  return { from } as any;
}

describe("serveAsesmen", () => {
  it("returns public questions without keys", async () => {
    const service = svcClient();
    // bank_soal select resolves to soal array with keys
    (service.from("bank_soal").select as any).mockResolvedValueOnce({
      data: [{ topik: "Fluida", soal: [{ jenis_soal: "pilihan_ganda", question_text: "P=?", options: { A: "ρgh" }, correct_answer: "A", explanation: "x" }] }],
      error: null,
    });
    // duplicate check on asesmen_taken via maybeSingle
    const out = await serveAsesmen(service, "m1");
    expect(out.questions[0].question_number).toBe(1);
    expect("correct_answer" in out.questions[0]).toBe(false);
    expect("explanation" in out.questions[0]).toBe(false);
  });

  it("throws 404 when no bank soal exists", async () => {
    const service = svcClient();
    (service.from("bank_soal").select as any).mockResolvedValueOnce({
      data: [], error: null,
    });
    await expect(serveAsesmen(service, "m1")).rejects.toThrow("Asesmen belum tersedia.");
  });
});

describe("submitAsesmen", () => {
  it("grades, inserts taken row, and builds mastery snapshot", async () => {
    const service = svcClient();
    const from = service.from;
    // bank soal read
    from("bank_soal").select.mockResolvedValueOnce({
      data: [{ topik: "F", soal: [{ jenis_soal: "pilihan_ganda", question_text: "P=?", options: { A: "ρgh" }, correct_answer: "A" }] }],
      error: null,
    });
    // asesmen_taken insert
    from("asesmen_taken").insert.mockResolvedValueOnce({ data: [{ id: "t-1" }], error: null });
    // mastery_snapshot insert
    from("mastery_snapshot").insert.mockResolvedValueOnce({ data: [{ id: "s-1" }], error: null });
    const out = await submitAsesmen(service, "user-1", "m1", { "1": "A" });
    expect(out.score).toBe(1);
    expect(out.submission_id).toBe("t-1");
    expect(from("asesmen_taken").insert).toHaveBeenCalled();
    expect(from("mastery_snapshot").insert).toHaveBeenCalled();
  });
});

describe("mastery band", () => {
  it("bands 90 as kuat", () => expect(bandForPct(90)).toBe("kuat"));
  it("bands 70 as cukup", () => expect(bandForPct(70)).toBe("cukup"));
  it("bands 50 as perlu_didalami", () => expect(bandForPct(50)).toBe("perlu_didalami"));
  it("bands 80 as kuat (boundary)", () => expect(bandForPct(80)).toBe("kuat"));
  it("bands 60 as cukup (boundary)", () => expect(bandForPct(60)).toBe("cukup"));
});
```

- [ ] **Step 2: Run to verify failure**

Run: `npx vitest run apps/api/src/domains/asesmen.test.ts apps/api/src/domains/mastery.test.ts`
Expected: FAIL — serveAsesmen/submitAsesmen/mastery module missing

- [ ] **Step 3: Implement — append to domains/asesmen.ts**

```ts
import type { SupabaseClient } from "@supabase/supabase-js";
import { AppError } from "../infrastructure/errors.js";
import { toPublicQuestion, type BankSoalQuestion } from "@haloguru-student/contracts";
import { assignQuestionNumbers, gradeSubmission } from "./asesmen.js";
import { buildMasterySnapshot } from "./mastery.js";

/** Serve an asesmen: read bank_soal via service (keys live there), strip keys. */
export async function serveAsesmen(service: SupabaseClient, materiId: string) {
  const { data, error } = await service
    .from("bank_soal")
    .select("topik, soal")
    .eq("materi_id", materiId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data || !Array.isArray(data.soal) || data.soal.length === 0) {
    throw new AppError(404, "Asesmen belum tersedia.");
  }
  const numbered = assignQuestionNumbers(data.soal as BankSoalQuestion[]);
  const questions = numbered.map((q) => toPublicQuestion(q as BankSoalQuestion));
  return { topik: data.topik, questions };
}

/** Submit: grade server-side, insert taken row + mastery snapshot. All writes via
 *  service (RLS has no INSERT policies on these tables — anti-forge). */
export async function submitAsesmen(
  service: SupabaseClient,
  userId: string,
  materiId: string,
  answers: Record<string, unknown>,
) {
  const { data, error } = await service
    .from("bank_soal")
    .select("soal")
    .eq("materi_id", materiId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data || !Array.isArray(data.soal) || data.soal.length === 0) {
    throw new AppError(404, "Asesmen belum tersedia.");
  }
  const numbered = assignQuestionNumbers(data.soal);
  const grade = gradeSubmission(numbered, answers);

  const { data: inserted, error: insErr } = await service
    .from("asesmen_taken")
    .insert({
      user_id: userId,
      materi_id: materiId,
      skor: grade.score,
      max_skor: grade.max_score,
      jawaban: answers as Record<string, unknown>,
    })
    .select("id")
    .single();
  if (insErr) throw new Error(insErr.message);

  await buildMasterySnapshot(service, userId, materiId, grade.score, grade.max_score);

  return { submission_id: inserted.id, score: grade.score, max_score: grade.max_score };
}
```

- [ ] **Step 4: Implement — create domains/mastery.ts**

```ts
import type { SupabaseClient } from "@supabase/supabase-js";
import { AppError } from "../infrastructure/errors.js";

export type MasteryBand = "kuat" | "cukup" | "perlu_didalami";

/** Fixed bands (no KKM in a student-only app): >=80 kuat, >=60 cukup, else perlu_didalami. */
export function bandForPct(pct: number): MasteryBand {
  if (pct >= 80) return "kuat";
  if (pct >= 60) return "cukup";
  return "perlu_didalami";
}

export async function buildMasterySnapshot(
  service: SupabaseClient,
  userId: string,
  materiId: string,
  score: number,
  maxScore: number,
): Promise<void> {
  const pct = maxScore > 0 ? (score / maxScore) * 100 : 0;
  const { error } = await service.from("mastery_snapshot").insert({
    user_id: userId,
    materi_id: materiId,
    persen_benar: Math.round(pct * 10) / 10,
    band: bandForPct(pct),
  });
  if (error) throw new Error(error.message);
}

export async function listMastery(client: SupabaseClient, userId: string) {
  const { data, error } = await client
    .from("mastery_snapshot")
    .select("id, materi_id, persen_benar, band, dibuat_at")
    .eq("user_id", userId)
    .order("dibuat_at", { ascending: true });
  if (error) throw new Error(error.message);

  // group by materi, take latest + previous for trend
  const byMateri = new Map<string, { persen: number; band: MasteryBand; dibuat: string }[]>();
  for (const row of data ?? []) {
    const arr = byMateri.get(row.materi_id) ?? [];
    arr.push({ persen: Number(row.persen_benar), band: row.band, dibuat: row.dibuat_at });
    byMateri.set(row.materi_id, arr);
  }

  const result = [];
  for (const [materiId, snapshots] of byMateri) {
    const latest = snapshots[snapshots.length - 1];
    const prev = snapshots.length >= 2 ? snapshots[snapshots.length - 2] : null;
    let trend: "naik" | "turun" | "stuck" = "stuck";
    if (prev && latest.persen > prev.persen) trend = "naik";
    if (prev && latest.persen < prev.persen) trend = "turun";
    result.push({
      materi_id: materiId,
      persen_benar: latest.persen,
      band: latest.band,
      trend,
      attempts: snapshots.length,
      terakhir_dikerjakan: latest.dibuat,
    });
  }
  return result;
}
```

- [ ] **Step 5: Run tests**

Run: `npx vitest run apps/api/src/domains/asesmen.test.ts apps/api/src/domains/mastery.test.ts`
Expected: PASS (10 + 2 + 5 = 17 tests total in these files)

- [ ] **Step 6: Typecheck + commit**

```bash
git add apps/api/src/domains/asesmen.ts apps/api/src/domains/asesmen.test.ts apps/api/src/domains/mastery.ts apps/api/src/domains/mastery.test.ts
git commit -m "feat(api): asesmen serve/submit + mastery snapshot and trend domains"
```

---

## Task 5: Asesmen + mastery routers

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/api/src/routes/asesmen.ts`
- Create: `/home/ghifari/haloguru-student/apps/api/src/routes/mastery.ts`
- Test: `/home/ghifari/haloguru-student/apps/api/src/routes/asesmen.test.ts`

- [ ] **Step 1: Write the failing router test — routes/asesmen.test.ts**

```ts
import { describe, expect, it, vi } from "vitest";
import { Hono } from "hono";
import { createAuthMiddleware } from "../middleware/auth.js";
import { errorMiddleware, errorHandler } from "../middleware/error.js";
import { asesmenRoute } from "./asesmen.js";
import { masteryRoute } from "./mastery.js";

vi.mock("../domains/asesmen.js", () => ({
  serveAsesmen: vi.fn(),
  submitAsesmen: vi.fn(),
}));
vi.mock("../domains/mastery.js", () => ({
  listMastery: vi.fn(),
}));

function testApp() {
  const t = new Hono();
  t.onError(errorHandler);
  t.use("*", errorMiddleware);
  t.use("*", createAuthMiddleware({ verifyUser: async () => ({ id: "user-1" }) }));
  t.route("/api/asesmen", asesmenRoute);
  t.route("/api/mastery", masteryRoute);
  return t;
}

import { serveAsesmen, submitAsesmen } from "../domains/asesmen.js";
import { listMastery } from "../domains/mastery.js";

describe("asesmen router", () => {
  it("serves questions with keys stripped", async () => {
    (serveAsesmen as any).mockResolvedValue({
      topik: "Fluida",
      questions: [{ question_number: 1, question_text: "P=?" }],
    });
    const res = await testApp().request("/api/asesmen/m1", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.questions[0].question_number).toBe(1);
  });

  it("returns 409 style error from domain 404", async () => {
    (serveAsesmen as any).mockRejectedValue(new Error("Asesmen belum tersedia."));
    const res = await testApp().request("/api/asesmen/m1", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(500);
  });

  it("submits answers and returns score", async () => {
    (submitAsesmen as any).mockResolvedValue({ submission_id: "t-1", score: 5, max_score: 10 });
    const res = await testApp().request("/api/asesmen/m1/submit", {
      method: "POST",
      headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
      body: JSON.stringify({ answers: { "1": "A" } }),
    });
    expect(res.status).toBe(200);
    expect((await res.json()).score).toBe(5);
  });

  it("rejects submit without answers", async () => {
    const res = await testApp().request("/api/asesmen/m1/submit", {
      method: "POST",
      headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    expect(res.status).toBe(400);
  });
});

describe("mastery router", () => {
  it("returns mastery list", async () => {
    (listMastery as any).mockResolvedValue([
      { materi_id: "m1", persen_benar: 90, band: "kuat", trend: "naik" },
    ]);
    const res = await testApp().request("/api/mastery", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(200);
    expect((await res.json()).data[0].band).toBe("kuat");
  });
});
```

- [ ] **Step 2: Run to verify failure**

Run: `npx vitest run apps/api/src/routes/asesmen.test.ts`
Expected: FAIL — module not found

- [ ] **Step 3: Write routes/asesmen.ts**

```ts
import { Hono } from "hono";
import { AppError } from "../infrastructure/errors.js";
import { serveAsesmen, submitAsesmen } from "../domains/asesmen.js";
import { asesmenSubmitSchema } from "@haloguru-student/contracts";
import type { AppEnv } from "../app.js";

export const asesmenRoute = new Hono<AppEnv>();

asesmenRoute.get("/:materiId", async (c) => {
  try {
    const out = await serveAsesmen(c.var.supabase, c.req.param("materiId"));
    return c.json(out);
  } catch (e) {
    if (e instanceof AppError) return c.json({ error: e.message }, e.status);
    return c.json({ error: "Terjadi kesalahan." }, 500);
  }
});

asesmenRoute.post("/:materiId/submit", async (c) => {
  try {
    const body = await c.req.json();
    const parsed = asesmenSubmitSchema.safeParse(body);
    if (!parsed.success) return c.json({ error: "Jawaban tidak valid." }, 400);
    const out = await submitAsesmen(
      c.var.supabase, // NOTE: routes pass the SERVICE client for writes — see below
      c.var.userId,
      c.req.param("materiId"),
      parsed.data.answers,
    );
    return c.json(out);
  } catch (e) {
    if (e instanceof AppError) return c.json({ error: e.message }, e.status);
    return c.json({ error: "Terjadi kesalahan." }, 500);
  }
});
```

NOTE (route-service wiring): `c.var.supabase` is the RLS-scoped client, but asesmen reads bank_soal and writes asesmen_taken/mastery_snapshot — all service-role operations. The submit route must use a service client. In app.ts, provide it via middleware or env. Cleanest: add a helper in app.ts that exposes a service client:

```ts
// app.ts — add to AppEnv Variables:
//   service: SupabaseClient;
// and in the route setup, register a tiny middleware:
app.use("/api/*", async (c, next) => {
  c.set("service", createServiceClient(c.env));
  await next();
});
```

Add `service` to AppEnv.Variables and the middleware. Then in asesmen.ts routes use `c.var.service` for serve/submit. Update the route code above: replace `c.var.supabase` with `c.var.service` in both handlers. The domain tests already use a service-shaped client.

- [ ] **Step 4: Write routes/mastery.ts**

```ts
import { Hono } from "hono";
import { listMastery } from "../domains/mastery.js";
import type { AppEnv } from "../app.js";

export const masteryRoute = new Hono<AppEnv>();

masteryRoute.get("/", async (c) => {
  try {
    const rows = await listMastery(c.var.supabase, c.var.userId);
    return c.json({ data: rows });
  } catch (e) {
    return c.json({ error: "Terjadi kesalahan." }, 500);
  }
});
```

- [ ] **Step 5: Update app.ts — service client middleware + route mounting**

Modify AppEnv:

```ts
export type AppEnv = {
  Bindings: SupabaseEnv;
  Variables: {
    userId: string;
    supabase: SupabaseClient;
    service: SupabaseClient;
  };
};
```

Add imports and middleware + mounts:

```ts
import { createServiceClient } from "./infrastructure/supabase.js";
import { asesmenRoute } from "./routes/asesmen.js";
import { masteryRoute } from "./routes/mastery.js";

app.use("/api/*", async (c, next) => {
  c.set("service", createServiceClient(c.env));
  await next();
});

app.route("/api/asesmen", asesmenRoute);
app.route("/api/mastery", masteryRoute);
```

- [ ] **Step 6: Run tests**

Run: `npx vitest run apps/api/src/routes/asesmen.test.ts`
Expected: PASS (5 tests)

- [ ] **Step 7: Typecheck + commit**

```bash
git add apps/api/src/routes/asesmen.ts apps/api/src/routes/asesmen.test.ts apps/api/src/routes/mastery.ts apps/api/src/app.ts
git commit -m "feat(api): asesmen + mastery routers with service client wiring"
```

---

## Task 6: Coach domain + AI provider

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/api/src/infrastructure/ai.ts`
- Create: `/home/ghifari/haloguru-student/apps/api/src/domains/coach.ts`
- Test: `/home/ghifari/haloguru-student/apps/api/src/infrastructure/ai.test.ts`
- Test: `/home/ghifari/haloguru-student/apps/api/src/domains/coach.test.ts`
- Modify: `/home/ghifari/haloguru-student/packages/contracts/src/schemas.ts` (add percakapan_id)
- Modify: `/home/ghifari/haloguru-student/packages/contracts/src/schemas.test.ts`

- [ ] **Step 1: Update contracts — add percakapan_id to coachMessageSchema**

In `packages/contracts/src/schemas.ts`, change coachMessageSchema:

```ts
export const coachMessageSchema = z.object({
  pertanyaan: z.string().min(1).max(2000),
  materi_id: z.string().optional(),
  bahan_ajar_id: z.string().optional(),
  percakapan_id: z.string().optional(),
});
```

Add a test in schemas.test.ts:

```ts
it("parses coach message with percakapan_id", () => {
  const body = { pertanyaan: "Halo", percakapan_id: "pc-1" };
  expect(coachMessageSchema.parse(body).percakapan_id).toBe("pc-1");
});
```

Run: `npx vitest run packages/contracts/src/schemas.test.ts` — expect PASS (9). Commit contracts change FIRST:

```bash
git add packages/contracts/src/schemas.ts packages/contracts/src/schemas.test.ts
git commit -m "feat(contracts): coachMessageSchema percakapan_id"
```

- [ ] **Step 2: Write the failing AI test — infrastructure/ai.test.ts**

```ts
import { describe, expect, it, vi } from "vitest";
import { createGeminiProvider } from "./ai.js";

describe("createGeminiProvider", () => {
  it("returns a reply and token count from a successful call", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: "Halo, ayo belajar!" }] } }],
        usageMetadata: { totalTokenCount: 42 },
      }),
    });
    const provider = createGeminiProvider("k", "gemini-x", fetchMock as any);
    const out = await provider.chat({ system: "Sobat", prompt: "Halo" });
    expect(out.reply).toBe("Halo, ayo belajar!");
    expect(out.tokens).toBe(42);
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toContain("gemini-x");
    expect(String(url)).toContain("key=k");
  });

  it("retries once on 500 then succeeds", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 500, json: async () => ({}) })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          candidates: [{ content: { parts: [{ text: "ok" }] } }],
          usageMetadata: { totalTokenCount: 5 },
        }),
      });
    const provider = createGeminiProvider("k", "gemini-x", fetchMock as any, {
      retries: 1,
      backoffMs: 1,
    });
    const out = await provider.chat({ system: "s", prompt: "p" });
    expect(out.reply).toBe("ok");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("throws after retries exhausted", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({}),
    });
    const provider = createGeminiProvider("k", "gemini-x", fetchMock as any, {
      retries: 1,
      backoffMs: 1,
    });
    await expect(provider.chat({ system: "s", prompt: "p" })).rejects.toThrow();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
```

- [ ] **Step 3: Run to verify failure**

Run: `npx vitest run apps/api/src/infrastructure/ai.test.ts`
Expected: FAIL — module not found

- [ ] **Step 4: Implement — infrastructure/ai.ts**

```ts
export interface ChatInput {
  system: string;
  prompt: string;
}

export interface ChatOutput {
  reply: string;
  tokens: number;
}

export interface AiProvider {
  chat(input: ChatInput): Promise<ChatOutput>;
}

export interface GeminiOptions {
  retries?: number;
  backoffMs?: number;
}

type FetchLike = (url: string, init: { method: string; headers: Record<string, string>; body: string }) => Promise<{
  ok: boolean;
  status: number;
  json: () => Promise<any>;
}>;

/** Direct Gemini REST provider — no SDK (works on Workers). Structured output via
 *  responseMimeType: application/json (optional, used by future mastery advisor). */
export function createGeminiProvider(
  apiKey: string,
  model: string,
  fetchImpl: FetchLike = fetch as unknown as FetchLike,
  opts: GeminiOptions = {},
): AiProvider {
  const { retries = 2, backoffMs = 300 } = opts;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  async function attempt(input: ChatInput, attempt: number): Promise<ChatOutput> {
    const res = await fetchImpl(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: input.prompt }] }],
        systemInstruction: { parts: [{ text: input.system }] },
        generationConfig: { temperature: 0.4 },
      }),
    });
    if (!res.ok) {
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, backoffMs * Math.pow(2, attempt)));
        return attempt(input, attempt + 1);
      }
      throw new Error(`AI request failed (${res.status})`);
    }
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    const tokens: number = data?.usageMetadata?.totalTokenCount ?? 0;
    return { reply: text, tokens };
  }

  return {
    chat: (input) => attempt(input, 0),
  };
}
```

- [ ] **Step 5: Run AI test to verify passes**

Run: `npx vitest run apps/api/src/infrastructure/ai.test.ts`
Expected: PASS (3 tests)

- [ ] **Step 6: Write the failing coach domain test — domains/coach.test.ts**

```ts
import { describe, expect, it, vi } from "vitest";
import { buildCoachContext, coachReply } from "./coach.js";

describe("buildCoachContext", () => {
  it("builds context from bahan ajar content", async () => {
    const client = {
      from: vi.fn().mockReturnValue({
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        maybeSingle: vi.fn().mockResolvedValue({
          data: { judul: "Efek Fotolistrik", isi: "# Efek Fotolistrik\nKonten panjang...", materi_id: "m1" },
          error: null,
        }),
      }),
    } as any;
    const ctx = await buildCoachContext(client, "b1");
    expect(ctx.label).toBe("Efek Fotolistrik");
    expect(ctx.content).toContain("Efek Fotolistrik");
  });

  it("throws 404 when bahan not found", async () => {
    const client = {
      from: vi.fn().mockReturnValue({
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
      }),
    } as any;
    await expect(buildCoachContext(client, "nope")).rejects.toThrow("Bahan ajar tidak ditemukan.");
  });

  it("truncates very long content", async () => {
    const client = {
      from: vi.fn().mockReturnValue({
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        maybeSingle: vi.fn().mockResolvedValue({
          data: { judul: "X", isi: "a".repeat(20000), materi_id: "m1" },
          error: null,
        }),
      }),
    } as any;
    const ctx = await buildCoachContext(client, "b1");
    expect(ctx.content.length).toBeLessThanOrEqual(12000);
  });
});

describe("coachReply", () => {
  it("builds scoped prompt and returns reply + tokens", async () => {
    const provider = {
      chat: vi.fn().mockResolvedValue({ reply: "Jawaban dari konteks", tokens: 33 }),
    };
    const out = await coachReply(provider as any, {
      pertanyaan: "Kenapa elektron keluar?",
      konteks: { label: "Efek Fotolistrik", content: "Efek fotolistrik adalah..." },
    });
    expect(out.reply).toBe("Jawaban dari konteks");
    expect(out.tokens).toBe(33);
    const input = (provider.chat as any).mock.calls[0][0];
    expect(input.system).toContain("Sobat");
    expect(input.prompt).toContain("Efek Fotolistrik");
    expect(input.prompt).toContain("Kenapa elektron keluar?");
  });
});
```

- [ ] **Step 7: Run to verify failure**

Run: `npx vitest run apps/api/src/domains/coach.test.ts`
Expected: FAIL — module not found

- [ ] **Step 8: Implement — domains/coach.ts**

```ts
import type { SupabaseClient } from "@supabase/supabase-js";
import { AppError } from "../infrastructure/errors.js";
import type { AiProvider } from "../infrastructure/ai.js";

export interface CoachContext {
  label: string;
  content: string;
}

const MAX_CONTENT_CHARS = 12000;

/** Scoped retrieval: context = the bahan ajar the student is reading. */
export async function buildCoachContext(
  client: SupabaseClient,
  bahanAjarId: string,
): Promise<CoachContext> {
  const { data, error } = await client
    .from("bahan_ajar")
    .select("judul, isi, materi_id")
    .eq("id", bahanAjarId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw new AppError(404, "Bahan ajar tidak ditemukan.");
  const content = data.isi.length > MAX_CONTENT_CHARS
    ? data.isi.slice(0, MAX_CONTENT_CHARS)
    : data.isi;
  return { label: data.judul, content };
}

const SYSTEM_PROMPT = `Kamu adalah Sobat, pendamping belajar siswa SMP/SMA di Indonesia.
Jawab dalam Bahasa Indonesia dengan nada ramah dan mengajar.
Gunakan HANYA informasi dari konteks materi yang diberikan. Jika pertanyaan di luar
topik materi atau meminta jawaban PR di luar materi, tolak dengan sopan dan arahkan
siswa kembali ke materi. Jangan pernah memberikan kunci jawaban asesmen.`;

export interface CoachReplyInput {
  pertanyaan: string;
  konteks: CoachContext;
}

/** Scoped coach reply — AI answers only from the bahan ajar context. */
export async function coachReply(
  provider: AiProvider,
  { pertanyaan, konteks }: CoachReplyInput,
) {
  const prompt = `Konteks materi: ${konteks.label}\n\n${konteks.content}\n\nPertanyaan siswa: ${pertanyaan}`;
  return provider.chat({ system: SYSTEM_PROMPT, prompt });
}
```

- [ ] **Step 9: Run coach tests**

Run: `npx vitest run apps/api/src/domains/coach.test.ts`
Expected: PASS (4 tests)

- [ ] **Step 10: Typecheck + commit**

```bash
git add apps/api/src/infrastructure/ai.ts apps/api/src/infrastructure/ai.test.ts apps/api/src/domains/coach.ts apps/api/src/domains/coach.test.ts
git commit -m "feat(api): gemini provider with retry + scoped coach domain"
```

---

## Task 7: Coach router + conversation persistence

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/api/src/routes/coach.ts`
- Test: `/home/ghifari/haloguru-student/apps/api/src/routes/coach.test.ts`

- [ ] **Step 1: Write the failing router test — routes/coach.test.ts**

```ts
import { describe, expect, it, vi } from "vitest";
import { Hono } from "hono";
import { createAuthMiddleware } from "../middleware/auth.js";
import { errorMiddleware, errorHandler } from "../middleware/error.js";
import { coachRoute } from "./coach.js";

vi.mock("../domains/coach.js", () => ({
  buildCoachContext: vi.fn().mockResolvedValue({ label: "Bahan X", content: "Konten" }),
  coachReply: vi.fn().mockResolvedValue({ reply: "Halo!", tokens: 10 }),
}));
vi.mock("../infrastructure/ai.js", () => ({
  createGeminiProvider: vi.fn().mockReturnValue({ chat: vi.fn() }),
}));

function testApp() {
  const t = new Hono();
  t.onError(errorHandler);
  t.use("*", errorMiddleware);
  t.use("*", createAuthMiddleware({ verifyUser: async () => ({ id: "user-1" }) }));
  t.use("*", async (c, next) => {
    c.set("service", { from: vi.fn() } as any);
    await next();
  });
  t.route("/api/coach", coachRoute);
  return t;
}

describe("coach router", () => {
  it("rejects empty message", async () => {
    const res = await testApp().request("/api/coach", {
      method: "POST",
      headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
      body: JSON.stringify({ pertanyaan: "" }),
    });
    expect(res.status).toBe(400);
  });

  it("returns reply for a valid message with bahan context", async () => {
    const res = await testApp().request("/api/coach", {
      method: "POST",
      headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
      body: JSON.stringify({ pertanyaan: "Apa itu foton?", bahan_ajar_id: "b1" }),
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.reply).toBe("Halo!");
  });
});
```

- [ ] **Step 2: Run to verify failure**

Run: `npx vitest run apps/api/src/routes/coach.test.ts`
Expected: FAIL — module not found

- [ ] **Step 3: Implement — routes/coach.ts**

```ts
import { Hono } from "hono";
import { AppError } from "../infrastructure/errors.js";
import { buildCoachContext, coachReply } from "../domains/coach.js";
import { createGeminiProvider } from "../infrastructure/ai.js";
import { coachMessageSchema } from "@haloguru-student/contracts";
import type { AppEnv } from "../app.js";

export const coachRoute = new Hono<AppEnv>();

coachRoute.post("/", async (c) => {
  try {
    const body = await c.req.json();
    const parsed = coachMessageSchema.safeParse(body);
    if (!parsed.success) return c.json({ error: "Pesan tidak valid." }, 400);
    const { pertanyaan, bahan_ajar_id, percakapan_id } = parsed.data;

    // Scoped retrieval: if a bahan is attached, build context from it.
    let konteks;
    if (bahan_ajar_id) {
      konteks = await buildCoachContext(c.var.supabase, bahan_ajar_id);
    }

    const provider = createGeminiProvider(c.env.GEMINI_API_KEY, c.env.GEMINI_MODEL);
    const { reply, tokens } = await coachReply(provider, {
      pertanyaan,
      konteks: konteks ?? { label: "", content: "" },
    });

    // Persist conversation via service client (RLS has owner-insert only).
    const service = c.var.service;
    const pesan = [
      { peran: "siswa", isi: pertanyaan, waktu: new Date().toISOString() },
      { peran: "sobat", isi: reply, waktu: new Date().toISOString() },
    ];
    let percakapanId = percakapan_id;
    if (percakapanId) {
      const { error: updErr } = await service
        .from("coach_riwayat")
        .update({ pesan, token_terpakai: tokens })
        .eq("id", percakapanId)
        .eq("user_id", c.var.userId);
      if (updErr) throw new Error(updErr.message);
    } else {
      const { data, error: insErr } = await service
        .from("coach_riwayat")
        .insert({
          user_id: c.var.userId,
          materi_id: null,
          bahan_ajar_id: bahan_ajar_id ?? null,
          pesan,
          token_terpakai: tokens,
        })
        .select("id")
        .single();
      if (insErr) throw new Error(insErr.message);
      percakapanId = data.id;
    }

    return c.json({ percakapan_id: percakapanId, reply });
  } catch (e) {
    if (e instanceof AppError) return c.json({ error: e.message }, e.status);
    return c.json({ error: "Sobat belum bisa menjawab. Coba lagi." }, 500);
  }
});

coachRoute.get("/percakapan", async (c) => {
  try {
    const { data, error } = await c.var.supabase
      .from("coach_riwayat")
      .select("id, pesan, token_terpakai, dibuat_at")
      .eq("user_id", c.var.userId)
      .order("dibuat_at", { ascending: false });
    if (error) throw new Error(error.message);
    return c.json({ data: data ?? [] });
  } catch (e) {
    return c.json({ error: "Gagal memuat percakapan." }, 500);
  }
});
```

NOTE: this MVP stores the FULL message array on every turn (overwrite, not append). `coach_riwayat.pesan` JSONB holds the conversation so far. Acceptable for MVP; a streaming/append design can replace it later. `materi_id` stays null unless the frontend sends it (extend later).

- [ ] **Step 4: Update app.ts — mount coach route**

```ts
import { coachRoute } from "./routes/coach.js";
app.route("/api/coach", coachRoute);
```

- [ ] **Step 5: Run tests**

Run: `npx vitest run apps/api/src/routes/coach.test.ts`
Expected: PASS (2 tests). If the service-client mock's `from` chain returns undefined on `.update()`, the test fails — the mock in testApp provides `{ from: vi.fn() }` which returns undefined for chained calls; the insert path in the test has no percakapan_id so it calls `.insert().select().single()`. Make the mock chainable:

```ts
c.set("service", {
  from: vi.fn().mockReturnValue({
    insert: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    single: vi.fn().mockResolvedValue({ data: { id: "pc-1" }, error: null }),
    update: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
  }),
} as any);
```

(Engineer: use this chainable mock in testApp — the snippet above is the minimal version; replace it with the chainable one.)

- [ ] **Step 6: Typecheck + commit**

```bash
git add apps/api/src/routes/coach.ts apps/api/src/routes/coach.test.ts apps/api/src/app.ts
git commit -m "feat(api): coach router with conversation persistence"
```

---

## Task 8: Profile + history domains/routes + final wiring

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/api/src/domains/profile.ts`
- Create: `/home/ghifari/haloguru-student/apps/api/src/routes/profile.ts`
- Create: `/home/ghifari/haloguru-student/apps/api/src/domains/history.ts`
- Create: `/home/ghifari/haloguru-student/apps/api/src/routes/history.ts`
- Test: `/home/ghifari/haloguru-student/apps/api/src/domains/profile.test.ts`
- Test: `/home/ghifari/haloguru-student/apps/api/src/domains/history.test.ts`
- Modify: `/home/ghifari/haloguru-student/apps/api/src/app.ts`

- [ ] **Step 1: Write failing tests**

`domains/profile.test.ts`:

```ts
import { describe, expect, it, vi } from "vitest";
import { getProfile, updateProfile } from "./profile.js";

describe("profile domain", () => {
  it("reads nama from user metadata", async () => {
    const client = {
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: { user_metadata: { nama: "Dina" } } },
          error: null,
        }),
      },
    } as any;
    const p = await getProfile(client);
    expect(p.nama).toBe("Dina");
  });

  it("falls back to empty nama", async () => {
    const client = {
      auth: {
        getUser: vi.fn().mockResolvedValue({ data: { user: { user_metadata: {} } }, error: null }),
      },
    } as any;
    const p = await getProfile(client);
    expect(p.nama).toBe("");
  });

  it("updates nama via updateUser", async () => {
    const client = {
      auth: {
        updateUser: vi.fn().mockResolvedValue({ data: { user: { user_metadata: { nama: "Budi" } } }, error: null }),
      },
    } as any;
    const p = await updateProfile(client, { nama: "Budi" });
    expect(p.nama).toBe("Budi");
    expect(client.auth.updateUser).toHaveBeenCalledWith({
      data: { nama: "Budi" },
    });
  });
});
```

`domains/history.test.ts`:

```ts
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
            materi: { bab: "Fluida", mapel: "Fisika" },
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
  });
});
```

- [ ] **Step 2: Run to verify failure**

Run: `npx vitest run apps/api/src/domains/profile.test.ts apps/api/src/domains/history.test.ts`
Expected: FAIL — module not found

- [ ] **Step 3: Implement — domains/profile.ts**

```ts
import type { SupabaseClient } from "@supabase/supabase-js";
import { profileSchema } from "@haloguru-student/contracts";

export async function getProfile(client: SupabaseClient) {
  const { data, error } = await client.auth.getUser();
  if (error) throw new Error(error.message);
  const meta = data.user?.user_metadata ?? {};
  return profileSchema.parse({
    nama: typeof meta.nama === "string" ? meta.nama : "",
    avatar_url: typeof meta.avatar_url === "string" ? meta.avatar_url : null,
  });
}

export async function updateProfile(client: SupabaseClient, input: { nama: string; avatar_url?: string | null }) {
  const parsed = profileSchema.parse(input);
  const { data, error } = await client.auth.updateUser({
    data: { nama: parsed.nama, avatar_url: parsed.avatar_url ?? null },
  });
  if (error) throw new Error(error.message);
  const meta = data.user?.user_metadata ?? {};
  return profileSchema.parse({
    nama: typeof meta.nama === "string" ? meta.nama : "",
    avatar_url: typeof meta.avatar_url === "string" ? meta.avatar_url : null,
  });
}
```

- [ ] **Step 4: Implement — domains/history.ts**

```ts
import type { SupabaseClient } from "@supabase/supabase-js";

export async function listHistory(client: SupabaseClient, userId: string, limit = 50) {
  const { data, error } = await client
    .from("asesmen_taken")
    .select("id, materi_id, skor, max_skor, dikerjakan_at, materi(bab, mapel, fase)")
    .eq("user_id", userId)
    .order("dikerjakan_at", { ascending: false })
    .limit(limit);
  if (error) throw new Error(error.message);
  return (data ?? []).map((r: any) => ({
    id: r.id,
    materi_id: r.materi_id,
    bab: r.materi?.bab ?? "",
    mapel: r.materi?.mapel ?? "",
    fase: r.materi?.fase ?? "",
    skor: r.skor,
    max_skor: r.max_skor,
    dikerjakan_at: r.dikerjakan_at,
  }));
}
```

- [ ] **Step 5: Implement routers**

`routes/profile.ts`:

```ts
import { Hono } from "hono";
import { getProfile, updateProfile } from "../domains/profile.js";
import type { AppEnv } from "../app.js";

export const profileRoute = new Hono<AppEnv>();

profileRoute.get("/", async (c) => {
  try {
    return c.json(await getProfile(c.var.supabase));
  } catch {
    return c.json({ error: "Gagal memuat profil." }, 500);
  }
});

profileRoute.put("/", async (c) => {
  try {
    const body = await c.req.json();
    const out = await updateProfile(c.var.supabase, body);
    return c.json(out);
  } catch {
    return c.json({ error: "Gagal menyimpan profil." }, 500);
  }
});
```

`routes/history.ts`:

```ts
import { Hono } from "hono";
import { listHistory } from "../domains/history.js";
import type { AppEnv } from "../app.js";

export const historyRoute = new Hono<AppEnv>();

historyRoute.get("/", async (c) => {
  try {
    return c.json({ data: await listHistory(c.var.supabase, c.var.userId) });
  } catch {
    return c.json({ error: "Gagal memuat riwayat." }, 500);
  }
});
```

- [ ] **Step 6: Update app.ts — mount profile + history**

```ts
import { profileRoute } from "./routes/profile.js";
import { historyRoute } from "./routes/history.js";
app.route("/api/profile", profileRoute);
app.route("/api/history", historyRoute);
```

- [ ] **Step 7: Run tests**

Run: `npx vitest run apps/api/src/domains/profile.test.ts apps/api/src/domains/history.test.ts`
Expected: PASS (3 + 1)

- [ ] **Step 8: Typecheck + full suite + commit**

```bash
npm run typecheck -w apps/api && npm test
git add apps/api/src/domains/profile.ts apps/api/src/domains/profile.test.ts apps/api/src/domains/history.ts apps/api/src/domains/history.test.ts apps/api/src/routes/profile.ts apps/api/src/routes/history.ts apps/api/src/app.ts
git commit -m "feat(api): profile + history domains and routes"
```

---

## Task 9: Full verification + API surface smoke test

**Files:**
- Modify: `/home/ghifari/haloguru-student/apps/api/src/app.test.ts`

- [ ] **Step 1: Update the skeleton app.test.ts for the new route surface**

Replace with:

```ts
import { describe, expect, it } from "vitest";
import { app } from "./app.js";

describe("api surface", () => {
  it("health endpoint works", async () => {
    const res = await app.request("/health");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("all /api routes require auth (no token → 401)", async () => {
    const routes = [
      "/api/materi", "/api/materi/m1", "/api/materi/m1/bahan", "/api/materi/bahan/b1",
      "/api/asesmen/m1", "/api/mastery", "/api/coach", "/api/coach/percakapan",
      "/api/profile", "/api/history",
    ];
    for (const r of routes) {
      const res = await app.request(r);
      expect(res.status, r).toBe(401);
    }
  });
});
```

- [ ] **Step 2: Run tests**

Run: `npx vitest run apps/api/src/app.test.ts`
Expected: PASS (2 tests). NOTE: the auth middleware calls `getUser(token)` against a fake/absent token — the middleware's verifyUser calls Supabase network; in tests there is no network → the promise may hang or reject. **If the 401 path hangs/fails**, stub the verifier: the app.test.ts must not exercise real network. Change approach — test the surface against a stub app (same pattern as other route tests):

```ts
import { Hono } from "hono";
import { createAuthMiddleware } from "./middleware/auth.js";
import { errorMiddleware, errorHandler } from "./middleware/error.js";
import { materiRoute } from "./routes/materi.js";
import { asesmenRoute } from "./routes/asesmen.js";
import { masteryRoute } from "./routes/mastery.js";
import { coachRoute } from "./routes/coach.js";
import { profileRoute } from "./routes/profile.js";
import { historyRoute } from "./routes/history.js";

const surface = new Hono();
surface.onError(errorHandler);
surface.use("*", errorMiddleware);
surface.use("*", createAuthMiddleware({ verifyUser: async () => null }));
surface.use("*", async (c, next) => {
  c.set("service", { from: vi.fn() } as any);
  await next();
});
surface.route("/api/materi", materiRoute);
surface.route("/api/asesmen", asesmenRoute);
surface.route("/api/mastery", masteryRoute);
surface.route("/api/coach", coachRoute);
surface.route("/api/profile", profileRoute);
surface.route("/api/history", historyRoute);

// route tests use `surface` with verifyUser returning null → 401 for every route
```

(Engineer: use this stub-app approach; keep the health check on the real `app`. Add `import { vi } from "vitest"`.)

- [ ] **Step 3: Full verification**

Run:
- `npm test` — all tests pass (contracts 9 + seed 9 + api ~40)
- `npm run lint` — clean
- `npm run seed` — still fails cleanly with env error (no DB touched)
- `npx wrangler deploy --dry-run` (from apps/api) — bundles without error

- [ ] **Step 4: Commit**

```bash
git add apps/api/src/app.test.ts
git commit -m "test(api): full route surface auth smoke test"
```

---

## Self-review notes

- **Spec coverage (§5):** materi list/detail/bahan ✓ (Task 2), asesmen serve/submit ✓ (Tasks 3-5), mastery ✓ (Tasks 4-5), coach ✓ (Tasks 6-7), profile ✓ (Task 8), history ✓ (Task 8). Auth ✓ (Task 1). Error handling ✓ (AppError + errorHandler).
- **Route order footgun:** `/bahan/:bahanId` must precede `/:id` in materi router (Task 2 Step 6) — Hono matches in registration order.
- **Service vs RLS client discipline:** reads (materi, bahan, mastery, history, profile) use `c.var.supabase`; bank_soal reads + writes (asesmen_taken, mastery_snapshot, coach_riwayat) use `c.var.service` (Task 5 Step 3, Task 7).
- **Type consistency:** `serveAsesmen(service, materiId)`, `submitAsesmen(service, userId, materiId, answers)`, `buildMasterySnapshot(service, userId, materiId, score, maxScore)`, `bandForPct(pct)`, `listMastery(client, userId)`, `buildCoachContext(client, bahanAjarId)`, `coachReply(provider, {pertanyaan, konteks})`, `createGeminiProvider(apiKey, model, fetchImpl?, opts?)` — all defined once and reused consistently.
- **Contract change:** `coachMessageSchema` gains `percakapan_id` (Task 6 Step 1) — committed before its consumers.
- **Deferred:** essay grading (seed has none), per-user rate limits, mastery "belajar ini next" AI recommendation (structured-output consumer — the provider supports responseMimeType later), streaming coach.
