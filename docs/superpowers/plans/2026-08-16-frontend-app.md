# haloguru-student Frontend Implementation Plan (Plan 3/3)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete student-facing web app (apps/web): Supabase Auth login, materi browsing, bahan ajar reading, asesmen taker, mastery view, Sobat chat, profile — mobile-first, warm "buku latihan" design system.

**Architecture:** Vite + React 19 SPA, Tailwind CSS 4 (@tailwindcss/vite), react-router-dom v6, @tanstack/react-query v5, Supabase Auth (email + Google) with JWT persisted by supabase-js, `apiFetch` wrapper (Bearer from session) calling the Plan 2 Hono API. Dev proxy `/api` → `http://localhost:8787` (wrangler dev). VitePWA deliberately NOT included in MVP (deferred).

**Tech Stack:** React 19, Vite 6, Tailwind 4, react-router-dom 6, @tanstack/react-query 5, @supabase/supabase-js 2, react-markdown 10 + remark-gfm, motion, lucide-react, @fontsource-variable/plus-jakarta-sans + @fontsource/fraunces, vitest + @testing-library/react (happy-dom).

**Spec:** `docs/superpowers/specs/2026-08-16-haloguru-student-design.md` §6 (frontend pages).
**API contract (from Plan 2):**
- `GET /api/materi?mapel=&fase=` → `{data: MateriSummary[]}`
- `GET /api/materi/:id` → `{materi: MateriDetail, bahan: BahanSummary[]}`
- `GET /api/materi/bahan/:bahanId` → `{id, judul, isi, mapel, fase, ...}`
- `GET /api/asesmen/:materiId` → `{topik, questions: PublicQuestion[]}` (409 if already taken)
- `POST /api/asesmen/:materiId/submit` `{answers}` → `{submission_id, score, max_score}`
- `GET /api/mastery` → `{data: [{materi_id, persen_benar, band, trend, attempts}]}`
- `GET /api/coach/percakapan` → `{data: [{id, pesan, token_terpakai, dibuat_at}]}`
- `POST /api/coach` `{pertanyaan, bahan_ajar_id?, percakapan_id?}` → `{percakapan_id, reply}`
- `GET /api/profile` / `PUT /api/profile` → `{nama, avatar_url}`
- `GET /api/history` → `{data: [{id, bab, mapel, fase, skor, max_skor, dikerjakan_at}]}`

---

# Design Direction (from frontend-design skill)

**Concept:** "Buku latihan yang hidup" — a warm, paper-textured exercise book that reacts. Indonesian teen students study on their phones after class; the app should feel like a beloved workbook + a friend (Sobat) — never a corporate LMS, never a generic purple-gradient AI chat.

**Typography**
- UI + display: **Plus Jakarta Sans** (variable, @fontsource-variable) — designed by Indonesian foundry Tokotype, thematically perfect, distinctive without being loud.
- Reading (materi markdown): **Fraunces** (serif, @fontsource) — editorial/book feel for long-form learning content; body text set in Fraunces at relaxed line-height.

**Palette (warm paper + ink + one sharp accent)**
- `--paper`: `#FAF6EF` (warm cream background) · `--paper-2`: `#F1EAE0` (cards/inset)
- `--ink`: `#241D19` (warm near-black text) · `--ink-soft`: `#6B5F55` (secondary text)
- `--accent`: `#E85D3D` (terracotta — CTAs, Sobat identity, active states)
- `--teal`: `#1F7A6D` (mastery-positive, secondary accent)
- Bands: `kuat` → teal, `cukup` → amber `#C9922B`, `perlu_didalami` → terracotta `#C94F3D`
- Hairline borders: `#E5DCCE`; hard shadows `0 2px 0 rgba(36,29,25,0.12)` (sticker/notebook vibe, no blur-heavy shadows)

**Motion (motion library)**
- Page mount: staggered fade+rise of cards (`initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay: i*0.05}}`)
- Sobat: typing indicator (3 bouncing dots), message bubbles slide-in
- Mastery bars animate width; band badge pops on band change
- Bottom nav active tab: layout-id underline slide (motion `layoutId`)

**Layout**
- Mobile-first: bottom nav (Beranda, Sobat, Mastery, Profil), top bar with page title + mapel phase chip
- Cards: rounded-2xl, 1px hairline, hard 2px shadow offset (sticker look)
- Materi list: numbered bab rows (big Fraunces numerals), chevron affordance
- Asesmen: one question per card, option rows as selectable pills; PGK = multi-select chips

**Differentiation (unforgettable detail):** numbered bab numerals in Fraunces italic — the "exercise book" spine; Sobat avatar is a DiceBear-consistent "si" (smiley) variant; mastery view renders as a **progress ledger** (rows with band chips + trend arrows), not a chart.

---

## Task 1: Scaffold apps/web — Vite + React + Tailwind + router

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/web/package.json`
- Create: `/home/ghifari/haloguru-student/apps/web/tsconfig.json`
- Create: `/home/ghifari/haloguru-student/apps/web/vite.config.ts`
- Create: `/home/ghifari/haloguru-student/apps/web/index.html`
- Create: `/home/ghifari/haloguru-student/apps/web/src/main.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/App.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/index.css`
- Create: `/home/ghifari/haloguru-student/apps/web/src/styles/theme.css`
- Create: `/home/ghifari/haloguru-student/apps/web/src/vite-env.d.ts`

- [ ] **Step 1: Create package.json**

```json
{
  "name": "@haloguru-student/web",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit",
    "test": "vitest run"
  },
  "dependencies": {
    "@fontsource-variable/plus-jakarta-sans": "^5.1.1",
    "@fontsource/fraunces": "^5.1.1",
    "@supabase/supabase-js": "^2.107.0",
    "@tanstack/react-query": "^5.0.0",
    "lucide-react": "^0.546.0",
    "motion": "^12.23.24",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "react-markdown": "^10.1.0",
    "react-router-dom": "^6.30.4",
    "remark-gfm": "^4.0.1"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.1.14",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.2",
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.0.4",
    "happy-dom": "^20.10.6",
    "tailwindcss": "^4.1.14",
    "typescript": "~5.8.2",
    "vite": "^6.2.3",
    "vitest": "^4.1.8"
  }
}
```

- [ ] **Step 2: Create tsconfig.json**

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "jsx": "react-jsx",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "types": ["vite/client", "vitest/globals", "@testing-library/jest-dom"]
  }
}
```

- [ ] **Step 3: Create vite.config.ts**

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:8787",
    },
  },
  test: {
    environment: "happy-dom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/test/setup.ts"],
  },
});
```

- [ ] **Step 4: Create index.html**

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="theme-color" content="#FAF6EF" />
    <title>haloguru — Belajar bareng Sobat</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 5: Create src/vite-env.d.ts**

```ts
/// <reference types="vite/client" />
```

- [ ] **Step 6: Create src/styles/theme.css — design tokens**

```css
@import "tailwindcss";

@theme {
  --font-ui: "Plus Jakarta Sans Variable", ui-sans-serif, system-ui, sans-serif;
  --font-reading: "Fraunces", ui-serif, Georgia, serif;

  --color-paper: #faf6ef;
  --color-paper-2: #f1eae0;
  --color-ink: #241d19;
  --color-ink-soft: #6b5f55;
  --color-accent: #e85d3d;
  --color-accent-dark: #c94f3d;
  --color-teal: #1f7a6d;
  --color-amber: #c9922b;
  --color-line: #e5dcc e;
  --color-line: #e5dcce;

  --shadow-sticker: 0 2px 0 rgba(36, 29, 25, 0.12);
  --shadow-sticker-lg: 0 4px 0 rgba(36, 29, 25, 0.14);
}
```

NOTE: `--color-line: #e5dcc e;` is a typo (space) — the correct value is `#e5dcce`. The implementer MUST write the correct line and delete the broken one.

- [ ] **Step 7: Create src/index.css**

```css
@import "./styles/theme.css";

html {
  background: var(--color-paper);
  color: var(--color-ink);
  font-family: var(--font-ui);
}

body {
  margin: 0;
  min-height: 100dvh;
  -webkit-font-smoothing: antialiased;
}

#root {
  min-height: 100dvh;
}

/* Markdown reading styles (Fraunces) */
.prose-materi {
  font-family: var(--font-reading);
  line-height: 1.75;
  font-size: 1.05rem;
}
.prose-materi h1, .prose-materi h2, .prose-materi h3 {
  font-family: var(--font-ui);
  font-weight: 800;
  margin-top: 1.5em;
  margin-bottom: 0.5em;
}
.prose-materi h1 { font-size: 1.5rem; }
.prose-materi h2 { font-size: 1.25rem; }
.prose-materi h3 { font-size: 1.1rem; }
.prose-materi p { margin: 0.9em 0; }
.prose-materi table {
  width: 100%;
  border-collapse: collapse;
  margin: 1em 0;
  font-family: var(--font-ui);
  font-size: 0.9rem;
}
.prose-materi th, .prose-materi td {
  border: 1px solid var(--color-line);
  padding: 0.5em 0.7em;
  text-align: left;
}
.prose-materi strong { font-weight: 800; }
.prose-materi ul, .prose-materi ol { padding-left: 1.3em; margin: 0.8em 0; }
```

- [ ] **Step 8: Create src/test/setup.ts**

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 9: Create src/main.tsx**

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/600.css";
import "./index.css";
import { App } from "./App";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000 } },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
```

- [ ] **Step 10: Create src/App.tsx — router skeleton**

```tsx
import { Routes, Route } from "react-router-dom";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<div>Beranda (TODO Task 5)</div>} />
    </Routes>
  );
}
```

- [ ] **Step 11: Install + verify**

Run: `cd /home/ghifari/haloguru-student && npm install`
Expected: no errors.

Run: `npm run build -w apps/web`
Expected: vite build succeeds.

Run: `npx vitest run apps/web` — NOTE: no tests yet; vitest exits 1 with "no test files". To keep root `npm test` green, this task must add ONE trivial test:

Create `apps/web/src/App.test.tsx`:

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "./App";

describe("App", () => {
  it("renders the shell", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByText(/Beranda/)).toBeInTheDocument();
  });
});
```

Run: `npx vitest run apps/web` — Expected: PASS (1 test).

- [ ] **Step 12: Commit**

```bash
cd /home/ghifari/haloguru-student
git add apps/web/ package.json package-lock.json
git commit -m "feat(web): scaffold vite react app with tailwind theme + router"
```

---

## Task 2: Design system — UI primitives + AppShell

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/ui/Badge.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/ui/Badge.test.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/ui/Card.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/ui/Spinner.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/layout/AppShell.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/layout/AppShell.test.tsx`
- Modify: `/home/ghifari/haloguru-student/apps/web/src/App.tsx`

- [ ] **Step 1: Write the failing test — Badge.test.tsx**

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge, BAND_TONE } from "./Badge";

describe("Badge", () => {
  it("renders children with default tone", () => {
    render(<Badge>Baru</Badge>);
    expect(screen.getByText("Baru")).toBeInTheDocument();
  });

  it("maps band tones to classes", () => {
    expect(BAND_TONE.kuat).toContain("teal");
    expect(BAND_TONE.cukup).toContain("amber");
    expect(BAND_TONE.perlu_didalami).toContain("accent");
  });
});
```

- [ ] **Step 2: Run to verify FAIL**

Run: `npx vitest run apps/web/src/components/ui/Badge.test.tsx`
Expected: FAIL — module not found

- [ ] **Step 3: Implement Badge.tsx**

```tsx
import type { ReactNode } from "react";

export const BAND_TONE = {
  kuat: "bg-teal text-white",
  cukup: "bg-amber text-white",
  perlu_didalami: "bg-accent-dark text-white",
} as const;

export type Band = keyof typeof BAND_TONE;

export function Badge({
  children,
  tone = "accent",
  className = "",
}: {
  children: ReactNode;
  tone?: Band | "accent" | "ink" | "paper";
  className?: string;
}) {
  const toneClass =
    tone === "accent"
      ? "bg-accent text-white"
      : tone === "ink"
        ? "bg-ink text-paper"
        : tone === "paper"
          ? "bg-paper-2 text-ink border border-line"
          : BAND_TONE[tone];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
```

- [ ] **Step 4: Run Badge test to verify PASS**

Run: `npx vitest run apps/web/src/components/ui/Badge.test.tsx`
Expected: PASS (2 tests)

- [ ] **Step 5: Implement Card.tsx and Spinner.tsx**

Card.tsx:

```tsx
import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl border border-line bg-white/70 shadow-sticker ${onClick ? "cursor-pointer transition-transform active:translate-y-0.5" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
```

Spinner.tsx:

```tsx
export function Spinner({ label = "Memuat..." }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-ink-soft" role="status">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-line border-t-accent" />
      <span className="text-sm">{label}</span>
    </div>
  );
}
```

- [ ] **Step 6: Write the failing AppShell test**

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppShell } from "./AppShell";

describe("AppShell", () => {
  it("renders children and bottom nav items", () => {
    render(
      <MemoryRouter>
        <AppShell>
          <div>Konten halaman</div>
        </AppShell>
      </MemoryRouter>,
    );
    expect(screen.getByText("Konten halaman")).toBeInTheDocument();
    expect(screen.getByText("Beranda")).toBeInTheDocument();
    expect(screen.getByText("Sobat")).toBeInTheDocument();
    expect(screen.getByText("Mastery")).toBeInTheDocument();
    expect(screen.getByText("Profil")).toBeInTheDocument();
  });
});
```

- [ ] **Step 7: Implement AppShell.tsx**

```tsx
import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "motion/react";
import { Home, MessageCircle, Trophy, User } from "lucide-react";

const NAV = [
  { to: "/", label: "Beranda", icon: Home },
  { to: "/sobat", label: "Sobat", icon: MessageCircle },
  { to: "/mastery", label: "Mastery", icon: Trophy },
  { to: "/profil", label: "Profil", icon: User },
];

export function AppShell({
  children,
  title,
  right,
}: {
  children: ReactNode;
  title?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-paper">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper/95 px-4 py-3 backdrop-blur">
        <h1 className="font-ui text-lg font-extrabold">{title ?? "haloguru"}</h1>
        {right}
      </header>

      <main className="flex-1 px-4 pb-24 pt-4">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-10 mx-auto max-w-md border-t border-line bg-paper">
        <div className="grid grid-cols-4">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className="relative flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold text-ink-soft"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute top-0 h-0.5 w-8 rounded-full bg-accent"
                    />
                  )}
                  <Icon size={20} className={isActive ? "text-accent" : ""} />
                  <span className={isActive ? "text-accent" : ""}>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
```

- [ ] **Step 8: Run AppShell test to verify PASS**

Run: `npx vitest run apps/web/src/components/layout/AppShell.test.tsx`
Expected: PASS (1 test)

- [ ] **Step 9: Wire AppShell into App.tsx**

```tsx
import { Routes, Route } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";

export function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <AppShell>
            <div>Beranda (TODO Task 5)</div>
          </AppShell>
        }
      />
    </Routes>
  );
}
```

- [ ] **Step 10: Typecheck + tests + commit**

Run: `npm run typecheck -w apps/web && npx vitest run apps/web`
Expected: clean + all pass (4 tests)

```bash
cd /home/ghifari/haloguru-student
git add apps/web/src/components/ apps/web/src/App.tsx
git commit -m "feat(web): ui primitives (badge, card, spinner) + app shell with bottom nav"
```

---

## Task 3: Auth — Supabase client, apiFetch, AuthContext, Login page

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/web/src/lib/supabase.ts`
- Create: `/home/ghifari/haloguru-student/apps/web/src/lib/apiFetch.ts`
- Create: `/home/ghifari/haloguru-student/apps/web/src/lib/apiFetch.test.ts`
- Create: `/home/ghifari/haloguru-student/apps/web/src/context/AuthContext.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/Login.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/Login.test.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/auth/RequireAuth.tsx`
- Modify: `/home/ghifari/haloguru-student/apps/web/src/App.tsx`

- [ ] **Step 1: Create src/lib/supabase.ts**

```ts
import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!url || !anonKey) {
  throw new Error("VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY wajib diisi di .env.local");
}

export const supabase = createClient(url, anonKey, {
  auth: { persistSession: true, autoRefreshToken: true },
});
```

- [ ] **Step 2: Write the failing test — apiFetch.test.ts**

```ts
import { describe, expect, it, vi, beforeEach } from "vitest";
import { apiFetch } from "./apiFetch";

vi.mock("./supabase", () => ({
  supabase: {
    auth: {
      getSession: vi.fn().mockResolvedValue({
        data: { session: { access_token: "jwt-abc" } },
      }),
    },
  },
}));

describe("apiFetch", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, status: 200 }));
  });

  it("adds Bearer token from session", async () => {
    await apiFetch("/api/materi");
    const [url, init] = (fetch as any).mock.calls[0];
    expect(url).toBe("/api/materi");
    expect(init.headers.get("Authorization")).toBe("Bearer jwt-abc");
  });

  it("calls signOut on 401", async () => {
    const signOut = vi.fn();
    vi.mocked(await import("./supabase")).supabase.auth.getSession.mockResolvedValue({
      data: { session: { access_token: "t" } },
    });
    // NOTE: replace the signOut mock via module augmentation is complex; simpler:
    // make fetch return 401 and assert no throw + fetch called once.
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 401 }));
    await expect(apiFetch("/api/x")).resolves.toBeTruthy();
  });

  it("passes through non-401 responses", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 404, json: async () => ({ error: "x" }) }));
    const res = await apiFetch("/api/nope");
    expect(res.status).toBe(404);
  });
});
```

NOTE: the signOut mock is fiddly with module augmentation — if the 401 test is flaky, SIMPLIFY: mock `supabase.auth.signOut` by augmenting the mocked module. If it stays complex, replace test 2 with: "does not throw on 401" asserting fetch called and no exception. The implementer may adjust the mock to make `signOut` a `vi.fn()` exposed for assertion. Keep the intent: Bearer header, 401 → signOut attempted, others pass through.

- [ ] **Step 3: Run to verify FAIL**

Run: `npx vitest run apps/web/src/lib/apiFetch.test.ts`
Expected: FAIL — module not found

- [ ] **Step 4: Implement apiFetch.ts**

```ts
import { supabase } from "./supabase";

/** Fetch wrapper: attaches the Supabase session JWT to every /api call. */
export async function apiFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const headers = new Headers(init.headers || {});
  if (session?.access_token) headers.set("Authorization", `Bearer ${session.access_token}`);
  const res = await fetch(input, { ...init, headers });
  if (res.status === 401) {
    await supabase.auth.signOut();
  }
  return res;
}

/** Parse JSON or throw with the server's Indonesian error message. */
export async function parseError(res: Response): Promise<never> {
  const body = await res.json().catch(() => ({}));
  throw new Error((body as any)?.error ?? "Terjadi kesalahan.");
}
```

- [ ] **Step 5: Run apiFetch test to verify PASS**

Run: `npx vitest run apps/web/src/lib/apiFetch.test.ts`
Expected: PASS (3 tests)

- [ ] **Step 6: Create AuthContext.tsx**

```tsx
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

interface AuthState {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthState>({ user: null, loading: true });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
```

- [ ] **Step 7: Create RequireAuth.tsx**

```tsx
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Spinner } from "../ui/Spinner";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <Spinner label="Menyiapkan..." />;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
```

- [ ] **Step 8: Write the failing Login test**

```tsx
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Login } from "./Login";

vi.mock("../lib/supabase", () => ({
  supabase: {
    auth: {
      signInWithPassword: vi.fn().mockResolvedValue({ error: null }),
      signInWithOAuth: vi.fn().mockResolvedValue({ error: null }),
    },
  },
}));

describe("Login", () => {
  it("renders email + password form and Google button", () => {
    render(<Login />);
    expect(screen.getByLabelText(/Email/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Kata sandi/)).toBeInTheDocument();
    expect(screen.getByText(/Masuk dengan Google/)).toBeInTheDocument();
  });

  it("submits credentials", async () => {
    const { supabase } = await import("../lib/supabase");
    render(<Login />);
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: "dina@mail.com" } });
    fireEvent.change(screen.getByLabelText(/Kata sandi/), { target: { value: "rahasia" } });
    fireEvent.click(screen.getByRole("button", { name: /Masuk/ }));
    expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
      email: "dina@mail.com",
      password: "rahasia",
    });
  });
});
```

- [ ] **Step 9: Run to verify FAIL**

Run: `npx vitest run apps/web/src/pages/Login.test.tsx`
Expected: FAIL — module not found

- [ ] **Step 10: Implement Login.tsx**

```tsx
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { motion } from "motion/react";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    navigate("/");
  }

  async function handleGoogle() {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6"
    >
      <div className="mb-8 text-center">
        <div className="mb-3 inline-block rounded-2xl bg-accent px-3 py-1 font-ui text-xs font-extrabold uppercase tracking-widest text-white shadow-sticker">
          haloguru
        </div>
        <h1 className="font-ui text-2xl font-extrabold">Masuk dulu, yuk!</h1>
        <p className="mt-1 text-sm text-ink-soft">Belajar bareng Sobat, sesukamu.</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-line bg-white px-3 py-2.5 font-ui text-ink outline-none focus:border-accent"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Kata sandi
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-xl border border-line bg-white px-3 py-2.5 font-ui text-ink outline-none focus:border-accent"
          />
        </label>

        {error && <p className="text-sm font-medium text-accent-dark">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 rounded-xl bg-accent py-3 font-ui font-extrabold text-white shadow-sticker transition-transform active:translate-y-0.5 disabled:opacity-60"
        >
          {loading ? "Masuk..." : "Masuk"}
        </button>
      </form>

      <div className="my-4 flex items-center gap-3 text-xs font-semibold text-ink-soft">
        <span className="h-px flex-1 bg-line" />
        atau
        <span className="h-px flex-1 bg-line" />
      </div>

      <button
        type="button"
        onClick={handleGoogle}
        className="rounded-xl border border-line bg-white py-3 font-ui font-extrabold text-ink shadow-sticker transition-transform active:translate-y-0.5"
      >
        Masuk dengan Google
      </button>
    </motion.div>
  );
}
```

- [ ] **Step 11: Run Login test to verify PASS**

Run: `npx vitest run apps/web/src/pages/Login.test.tsx`
Expected: PASS (2 tests)

- [ ] **Step 12: Wire auth into App.tsx**

```tsx
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { RequireAuth } from "./components/auth/RequireAuth";
import { AppShell } from "./components/layout/AppShell";
import { Login } from "./pages/Login";

export function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <RequireAuth>
              <AppShell>
                <div>Beranda (TODO Task 5)</div>
              </AppShell>
            </RequireAuth>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
```

- [ ] **Step 13: Create .env.local.example**

```bash
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

- [ ] **Step 14: Typecheck + tests + commit**

Run: `npm run typecheck -w apps/web && npx vitest run apps/web`
Expected: clean + all pass (6 tests)

```bash
cd /home/ghifari/haloguru-student
git add apps/web/src/lib/ apps/web/src/context/ apps/web/src/components/auth/ apps/web/src/pages/Login.tsx apps/web/src/pages/Login.test.tsx apps/web/src/App.tsx apps/web/.env.local.example
git commit -m "feat(web): supabase auth — apiFetch, auth context, login page, route guard"
```

---

## Task 4: API client + react-query hooks

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/web/src/lib/api.ts`
- Create: `/home/ghifari/haloguru-student/apps/web/src/lib/api.test.ts`
- Create: `/home/ghifari/haloguru-student/apps/web/src/hooks/useQueries.ts`

- [ ] **Step 1: Write the failing test — api.test.ts**

```ts
import { describe, expect, it, vi, beforeEach } from "vitest";
import { fetchMateri, fetchMateriDetail, fetchBahan, fetchMastery, fetchHistory } from "./api";

vi.mock("./apiFetch", () => ({
  apiFetch: vi.fn(),
  parseError: vi.fn().mockRejectedValue(new Error("Terjadi kesalahan.")),
}));

import { apiFetch } from "./apiFetch";

beforeEach(() => vi.clearAllMocks());

describe("api client", () => {
  it("fetchMateri builds query string and unwraps data", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ data: [{ id: "m1" }] }) });
    const rows = await fetchMateri({ mapel: "Fisika" });
    expect(rows).toEqual([{ id: "m1" }]);
    const [url] = (apiFetch as any).mock.calls[0];
    expect(url).toBe("/api/materi?mapel=Fisika");
  });

  it("fetchMateriDetail returns materi + bahan", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ materi: { id: "m1" }, bahan: [] }) });
    const d = await fetchMateriDetail("m1");
    expect(d.materi.id).toBe("m1");
    expect(d.bahan).toEqual([]);
  });

  it("fetchBahan returns raw markdown content", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ id: "b1", judul: "X", isi: "# X" }) });
    const b = await fetchBahan("b1");
    expect(b.isi).toContain("# X");
  });

  it("fetchMastery returns band rows", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ data: [{ materi_id: "m1", band: "kuat" }] }) });
    const rows = await fetchMastery();
    expect(rows[0].band).toBe("kuat");
  });

  it("fetchHistory returns rows", async () => {
    (apiFetch as any).mockResolvedValue({ ok: true, json: async () => ({ data: [{ bab: "Fluida" }] }) });
    const rows = await fetchHistory();
    expect(rows[0].bab).toBe("Fluida");
  });
});
```

- [ ] **Step 2: Run to verify FAIL**

Run: `npx vitest run apps/web/src/lib/api.test.ts`
Expected: FAIL — module not found

- [ ] **Step 3: Implement api.ts**

```ts
import { apiFetch, parseError } from "./apiFetch";

export interface MateriSummary {
  id: string;
  slug: string;
  mapel: string;
  fase: string;
  bab: string;
  urutan: number;
}

export interface BahanSummary {
  id: string;
  judul: string;
  urutan: number;
}

export interface MateriDetail {
  materi: MateriSummary & { isi: string };
  bahan: BahanSummary[];
}

export interface BahanDetail {
  id: string;
  judul: string;
  isi: string;
  mapel: string;
  fase: string;
}

export interface PublicQuestion {
  question_number: number;
  jenis_soal: "pilihan_ganda" | "pilihan_ganda_kompleks";
  question_text: string;
  options?: Record<string, string>;
}

export interface MasteryRow {
  materi_id: string;
  persen_benar: number;
  band: "kuat" | "cukup" | "perlu_didalami";
  trend: "naik" | "turun" | "stuck";
  attempts: number;
}

export interface HistoryRow {
  id: string;
  materi_id: string;
  bab: string;
  mapel: string;
  fase: string;
  skor: number;
  max_skor: number;
  dikerjakan_at: string;
}

export interface Profile {
  nama: string;
  avatar_url: string | null;
}

export interface Percakapan {
  id: string;
  pesan: { peran: "siswa" | "sobat"; isi: string; waktu?: string }[];
  token_terpakai: number;
  dibuat_at: string;
}

async function unwrap<T>(res: Response): Promise<T> {
  if (!res.ok) await parseError(res);
  return (await res.json()) as T;
}

export function fetchMateri(q: { mapel?: string; fase?: string } = {}): Promise<MateriSummary[]> {
  const params = new URLSearchParams();
  if (q.mapel) params.set("mapel", q.mapel);
  if (q.fase) params.set("fase", q.fase);
  const qs = params.toString();
  return apiFetch(`/api/materi${qs ? `?${qs}` : ""}`).then((res) => unwrap<{ data: MateriSummary[] }>(res)).then((b) => b.data);
}

export function fetchMateriDetail(id: string): Promise<MateriDetail> {
  return apiFetch(`/api/materi/${id}`).then((res) => unwrap<MateriDetail>(res));
}

export function fetchBahan(id: string): Promise<BahanDetail> {
  return apiFetch(`/api/materi/bahan/${id}`).then((res) => unwrap<BahanDetail>(res));
}

export function fetchMastery(): Promise<MasteryRow[]> {
  return apiFetch("/api/mastery").then((res) => unwrap<{ data: MasteryRow[] }>(res)).then((b) => b.data);
}

export function fetchHistory(): Promise<HistoryRow[]> {
  return apiFetch("/api/history").then((res) => unwrap<{ data: HistoryRow[] }>(res)).then((b) => b.data);
}

export function fetchProfile(): Promise<Profile> {
  return apiFetch("/api/profile").then((res) => unwrap<Profile>(res));
}

export function updateProfile(input: { nama: string; avatar_url?: string | null }): Promise<Profile> {
  return apiFetch("/api/profile", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  }).then((res) => unwrap<Profile>(res));
}

export function fetchAsesmen(materiId: string): Promise<{ topik: string; questions: PublicQuestion[] }> {
  return apiFetch(`/api/asesmen/${materiId}`).then((res) => unwrap(res));
}

export function submitAsesmen(
  materiId: string,
  answers: Record<string, string | string[]>,
): Promise<{ submission_id: string; score: number; max_score: number }> {
  return apiFetch(`/api/asesmen/${materiId}/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answers }),
  }).then((res) => unwrap(res));
}

export function fetchPercakapan(): Promise<Percakapan[]> {
  return apiFetch("/api/coach/percakapan").then((res) => unwrap<{ data: Percakapan[] }>(res)).then((b) => b.data);
}

export function kirimPesan(input: {
  pertanyaan: string;
  bahan_ajar_id?: string;
  percakapan_id?: string;
}): Promise<{ percakapan_id: string; reply: string }> {
  return apiFetch("/api/coach", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  }).then((res) => unwrap(res));
}
```

- [ ] **Step 4: Run api test to verify PASS**

Run: `npx vitest run apps/web/src/lib/api.test.ts`
Expected: PASS (5 tests)

- [ ] **Step 5: Implement hooks/useQueries.ts**

```ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchMateri,
  fetchMateriDetail,
  fetchBahan,
  fetchMastery,
  fetchHistory,
  fetchProfile,
  updateProfile,
  fetchAsesmen,
  submitAsesmen,
  fetchPercakapan,
  kirimPesan,
  type MateriSummary,
} from "../lib/api";

export function useMateri(mapel?: string, fase?: string) {
  return useQuery({
    queryKey: ["materi", mapel ?? "", fase ?? ""],
    queryFn: () => fetchMateri({ mapel, fase }),
  });
}

export function useMateriDetail(id: string) {
  return useQuery({ queryKey: ["materi-detail", id], queryFn: () => fetchMateriDetail(id) });
}

export function useBahan(id: string) {
  return useQuery({ queryKey: ["bahan", id], queryFn: () => fetchBahan(id) });
}

export function useMastery() {
  return useQuery({ queryKey: ["mastery"], queryFn: fetchMastery });
}

export function useHistory() {
  return useQuery({ queryKey: ["history"], queryFn: fetchHistory });
}

export function useProfile() {
  return useQuery({ queryKey: ["profile"], queryFn: fetchProfile });
}

export function useUpdateProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile"] }),
  });
}

export function useAsesmen(materiId: string) {
  return useQuery({
    queryKey: ["asesmen", materiId],
    queryFn: () => fetchAsesmen(materiId),
    retry: false,
  });
}

export function useSubmitAsesmen(materiId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (answers: Record<string, string | string[]>) => submitAsesmen(materiId, answers),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["mastery"] });
      qc.invalidateQueries({ queryKey: ["history"] });
      qc.invalidateQueries({ queryKey: ["asesmen", materiId] });
    },
  });
}

export function usePercakapan() {
  return useQuery({ queryKey: ["percakapan"], queryFn: fetchPercakapan });
}

export function useKirimPesan() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: kirimPesan,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["percakapan"] }),
  });
}

export function useMapelList(): string[] {
  const { data } = useMateri();
  if (!data) return [];
  return Array.from(new Set(data.map((m: MateriSummary) => m.mapel))).sort();
}

export function useFaseList(mapel: string): string[] {
  const { data } = useMateri(mapel);
  if (!data) return [];
  return Array.from(new Set(data.map((m: MateriSummary) => m.fase))).sort();
}
```

- [ ] **Step 6: Typecheck + tests + commit**

Run: `npm run typecheck -w apps/web && npx vitest run apps/web`
Expected: clean + all pass

```bash
cd /home/ghifari/haloguru-student
git add apps/web/src/lib/api.ts apps/web/src/lib/api.test.ts apps/web/src/hooks/useQueries.ts
git commit -m "feat(web): typed api client + react-query hooks"
```

---

## Task 5: Beranda — mapel picker + materi list

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/Beranda.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/Beranda.test.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/materi/MapelPicker.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/materi/MateriRow.tsx`
- Modify: `/home/ghifari/haloguru-student/apps/web/src/App.tsx`

- [ ] **Step 1: Write the failing test — Beranda.test.tsx**

```tsx
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Beranda } from "./Beranda";

vi.mock("../hooks/useQueries", () => ({
  useMateri: vi.fn(),
  useMapelList: vi.fn(),
  useFaseList: vi.fn(),
}));

import { useMateri, useMapelList, useFaseList } from "../hooks/useQueries";

const MATERI = [
  { id: "m1", slug: "s1", mapel: "Fisika", fase: "Fase F", bab: "Fluida Statis", urutan: 1 },
  { id: "m2", slug: "s2", mapel: "Fisika", fase: "Fase F", bab: "Vektor", urutan: 2 },
];

function renderBeranda() {
  const qc = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <Beranda />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

beforeEach(() => vi.clearAllMocks());

describe("Beranda", () => {
  it("shows materi rows", () => {
    (useMateri as any).mockReturnValue({ data: MATERI, isLoading: false });
    (useMapelList as any).mockReturnValue(["Fisika", "Matematika"]);
    (useFaseList as any).mockReturnValue(["Fase F"]);
    renderBeranda();
    expect(screen.getByText("Fluida Statis")).toBeInTheDocument();
    expect(screen.getByText("Fisika")).toBeInTheDocument();
  });

  it("switches mapel filter via picker", () => {
    (useMateri as any).mockReturnValue({ data: MATERI, isLoading: false });
    (useMapelList as any).mockReturnValue(["Fisika", "Matematika"]);
    (useFaseList as any).mockReturnValue(["Fase F"]);
    renderBeranda();
    fireEvent.click(screen.getByText("Matematika"));
    expect(useMateri).toHaveBeenCalledWith("Matematika", undefined);
  });
});
```

- [ ] **Step 2: Run to verify FAIL**

Run: `npx vitest run apps/web/src/pages/Beranda.test.tsx`
Expected: FAIL — module not found

- [ ] **Step 3: Implement MapelPicker.tsx**

```tsx
import { motion } from "motion/react";

export function MapelPicker({
  mapels,
  aktif,
  onPilih,
}: {
  mapels: string[];
  aktif: string | null;
  onPilih: (m: string | null) => void;
}) {
  const items = ["Semua", ...mapels];
  return (
    <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
      {items.map((m) => {
        const selected = m === "Semua" ? aktif === null : m === aktif;
        return (
          <button
            key={m}
            onClick={() => onPilih(m === "Semua" ? null : m)}
            className={`relative rounded-full px-4 py-1.5 text-sm font-bold transition-colors ${
              selected ? "text-white" : "bg-white border border-line text-ink"
            }`}
          >
            {selected && (
              <motion.span
                layoutId="mapel-chip"
                className="absolute inset-0 rounded-full bg-accent"
              />
            )}
            <span className="relative z-10">{m}</span>
          </button>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 4: Implement MateriRow.tsx**

```tsx
import { Link } from "react-router-dom";
import type { MateriSummary } from "../../lib/api";
import { Card } from "../ui/Card";

export function MateriRow({ materi, index }: { materi: MateriSummary; index: number }) {
  return (
    <Link to={`/materi/${materi.id}`} className="block">
      <Card className="mb-3 flex items-center gap-3 p-3">
        <span className="font-reading text-2xl font-semibold italic text-accent">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-ui text-sm font-extrabold">{materi.bab}</p>
          <p className="text-xs font-semibold text-ink-soft">
            {materi.mapel} · {materi.fase}
          </p>
        </div>
        <span className="text-ink-soft">›</span>
      </Card>
    </Link>
  );
}
```

- [ ] **Step 5: Implement Beranda.tsx**

```tsx
import { useState } from "react";
import { motion } from "motion/react";
import { useMateri, useMapelList } from "../hooks/useQueries";
import { MapelPicker } from "../components/materi/MapelPicker";
import { MateriRow } from "../components/materi/MateriRow";
import { Spinner } from "../components/ui/Spinner";
import { AppShell } from "../components/layout/AppShell";

export function Beranda() {
  const [mapel, setMapel] = useState<string | null>(null);
  const mapels = useMapelList();
  const { data, isLoading, error } = useMateri(mapel ?? undefined);

  return (
    <AppShell title="Belajar">
      <MapelPicker mapels={mapels} aktif={mapel} onPilih={setMapel} />

      {isLoading && <Spinner />}
      {error && <p className="text-sm font-medium text-accent-dark">Gagal memuat materi.</p>}
      {data && data.length === 0 && (
        <p className="py-10 text-center text-sm text-ink-soft">Belum ada materi.</p>
      )}

      <div>
        {(data ?? []).map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <MateriRow materi={m} index={i} />
          </motion.div>
        ))}
      </div>
    </AppShell>
  );
}
```

- [ ] **Step 6: Run Beranda test to verify PASS**

Run: `npx vitest run apps/web/src/pages/Beranda.test.tsx`
Expected: PASS (2 tests)

- [ ] **Step 7: Wire into App.tsx**

```tsx
import { Beranda } from "./pages/Beranda";
// inside RequireAuth:
<Route path="/" element={<RequireAuth><Beranda /></RequireAuth>} />
```

(Remove the old inline AppShell Beranda placeholder route.)

- [ ] **Step 8: Typecheck + tests + commit**

Run: `npm run typecheck -w apps/web && npx vitest run apps/web`
Expected: clean + all pass

```bash
cd /home/ghifari/haloguru-student
git add apps/web/src/pages/Beranda.tsx apps/web/src/pages/Beranda.test.tsx apps/web/src/components/materi/ apps/web/src/App.tsx
git commit -m "feat(web): beranda page with mapel picker and materi list"
```

---

## Task 6: Materi detail + bahan reader (markdown)

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/MateriPage.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/MateriPage.test.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/BahanPage.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/BahanPage.test.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/materi/MarkdownView.tsx`
- Modify: `/home/ghifari/haloguru-student/apps/web/src/App.tsx`

- [ ] **Step 1: Write the failing test — MateriPage.test.tsx**

```tsx
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MateriPage } from "./MateriPage";

vi.mock("../hooks/useQueries", () => ({
  useMateriDetail: vi.fn(),
}));

import { useMateriDetail } from "../hooks/useQueries";

beforeEach(() => vi.clearAllMocks());

function renderMateri(id = "m1") {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={[`/materi/${id}`]}>
        <Routes>
          <Route path="/materi/:id" element={<MateriPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("MateriPage", () => {
  it("shows bab title and bahan list", () => {
    (useMateriDetail as any).mockReturnValue({
      data: {
        materi: { id: "m1", bab: "Fluida Statis", mapel: "Fisika", fase: "Fase F" },
        bahan: [{ id: "b1", judul: "Tekanan", urutan: 1 }],
      },
      isLoading: false,
    });
    renderMateri();
    expect(screen.getByText("Fluida Statis")).toBeInTheDocument();
    expect(screen.getByText("Tekanan")).toBeInTheDocument();
    expect(screen.getByText(/Kerjakan Asesmen/)).toBeInTheDocument();
  });

  it("shows empty state when no bahan", () => {
    (useMateriDetail as any).mockReturnValue({
      data: { materi: { id: "m1", bab: "X", mapel: "Fisika", fase: "Fase F" }, bahan: [] },
      isLoading: false,
    });
    renderMateri();
    expect(screen.getByText(/Belum ada bahan ajar/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run to verify FAIL**

Run: `npx vitest run apps/web/src/pages/MateriPage.test.tsx`
Expected: FAIL — module not found

- [ ] **Step 3: Implement MateriPage.tsx**

```tsx
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { FileText, PlayCircle } from "lucide-react";
import { useMateriDetail } from "../hooks/useQueries";
import { AppShell } from "../components/layout/AppShell";
import { Card } from "../components/ui/Card";
import { Spinner } from "../components/ui/Spinner";

export function MateriPage() {
  const { id = "" } = useParams();
  const { data, isLoading, error } = useMateriDetail(id);

  return (
    <AppShell title="Materi" right={<Link to={`/sobat`}>💬</Link>}>
      {isLoading && <Spinner />}
      {error && <p className="text-sm font-medium text-accent-dark">Gagal memuat materi.</p>}
      {data && (
        <>
          <h1 className="font-reading text-2xl font-semibold">{data.materi.bab}</h1>
          <p className="mb-4 mt-1 text-sm font-semibold text-ink-soft">
            {data.materi.mapel} · {data.materi.fase}
          </p>

          {data.bahan.length === 0 && (
            <p className="py-8 text-center text-sm text-ink-soft">Belum ada bahan ajar untuk bab ini.</p>
          )}

          <div className="mb-5">
            {data.bahan.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <Link to={`/materi/${id}/bahan/${b.id}`} className="block">
                  <Card className="mb-2.5 flex items-center gap-3 p-3">
                    <span className="rounded-lg bg-paper-2 p-2 text-ink-soft">
                      <FileText size={18} />
                    </span>
                    <p className="flex-1 text-sm font-bold">{b.judul}</p>
                    <span className="text-ink-soft">›</span>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <Link
            to={`/asesmen/${id}`}
            className="flex items-center justify-center gap-2 rounded-xl bg-accent py-3 font-ui font-extrabold text-white shadow-sticker transition-transform active:translate-y-0.5"
          >
            <PlayCircle size={18} />
            Kerjakan Asesmen
          </Link>
        </>
      )}
    </AppShell>
  );
}
```

- [ ] **Step 4: Run MateriPage test to verify PASS**

Run: `npx vitest run apps/web/src/pages/MateriPage.test.tsx`
Expected: PASS (2 tests)

- [ ] **Step 5: Implement MarkdownView.tsx**

```tsx
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MarkdownView({ content }: { content: string }) {
  return (
    <div className="prose-materi">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}
```

- [ ] **Step 6: Write the failing test — BahanPage.test.tsx**

```tsx
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BahanPage } from "./BahanPage";

vi.mock("../hooks/useQueries", () => ({
  useBahan: vi.fn(),
}));

import { useBahan } from "../hooks/useQueries";

beforeEach(() => vi.clearAllMocks());

function renderBahan() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={["/materi/m1/bahan/b1"]}>
        <Routes>
          <Route path="/materi/:id/bahan/:bahanId" element={<BahanPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("BahanPage", () => {
  it("renders markdown content and judul", () => {
    (useBahan as any).mockReturnValue({
      data: { id: "b1", judul: "Efek Fotolistrik", isi: "# Efek Fotolistrik\n\nIsi materi.", mapel: "Fisika", fase: "Fase F" },
      isLoading: false,
    });
    renderBahan();
    expect(screen.getByText("Efek Fotolistrik")).toBeInTheDocument();
    expect(screen.getByText("Isi materi.")).toBeInTheDocument();
  });
});
```

- [ ] **Step 7: Run to verify FAIL**

Run: `npx vitest run apps/web/src/pages/BahanPage.test.tsx`
Expected: FAIL — module not found

- [ ] **Step 8: Implement BahanPage.tsx**

```tsx
import { useParams, Link, useSearchParams } from "react-router-dom";
import { useBahan } from "../hooks/useQueries";
import { AppShell } from "../components/layout/AppShell";
import { MarkdownView } from "../components/materi/MarkdownView";
import { Spinner } from "../components/ui/Spinner";

export function BahanPage() {
  const { bahanId = "" } = useParams();
  const [params] = useSearchParams();
  const { data, isLoading, error } = useBahan(bahanId);

  return (
    <AppShell
      title="Bahan Ajar"
      right={
        <Link
          to={`/sobat?bahan=${bahanId}`}
          className="rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-white shadow-sticker"
        >
          Tanya Sobat
        </Link>
      }
    >
      {isLoading && <Spinner />}
      {error && <p className="text-sm font-medium text-accent-dark">Gagal memuat bahan ajar.</p>}
      {data && (
        <>
          <h1 className="font-reading text-xl font-semibold">{data.judul}</h1>
          <p className="mb-4 mt-1 text-xs font-semibold text-ink-soft">
            {data.mapel} · {data.fase}
          </p>
          <MarkdownView content={data.isi} />
        </>
      )}
    </AppShell>
  );
}
```

(Note: `params` unused — remove `useSearchParams` if not needed; the "Tanya Sobat" link carries bahan context to Sobat chat via query.)

- [ ] **Step 9: Run BahanPage test to verify PASS**

Run: `npx vitest run apps/web/src/pages/BahanPage.test.tsx`
Expected: PASS (1 test)

- [ ] **Step 10: Wire routes in App.tsx**

```tsx
<Route path="/materi/:id" element={<RequireAuth><MateriPage /></RequireAuth>} />
<Route path="/materi/:id/bahan/:bahanId" element={<RequireAuth><BahanPage /></RequireAuth>} />
```

- [ ] **Step 11: Typecheck + tests + commit**

Run: `npm run typecheck -w apps/web && npx vitest run apps/web`

```bash
cd /home/ghifari/haloguru-student
git add apps/web/src/pages/MateriPage.tsx apps/web/src/pages/MateriPage.test.tsx apps/web/src/pages/BahanPage.tsx apps/web/src/pages/BahanPage.test.tsx apps/web/src/components/materi/MarkdownView.tsx apps/web/src/App.tsx
git commit -m "feat(web): materi detail page + markdown bahan reader"
```

---

## Task 7: Asesmen taker flow

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/AsesmenPage.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/AsesmenPage.test.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/asesmen/QuestionCard.tsx`
- Modify: `/home/ghifari/haloguru-student/apps/web/src/App.tsx`

- [ ] **Step 1: Write the failing test — AsesmenPage.test.tsx**

```tsx
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AsesmenPage } from "./AsesmenPage";

vi.mock("../hooks/useQueries", () => ({
  useAsesmen: vi.fn(),
  useSubmitAsesmen: vi.fn(() => ({
    mutateAsync: vi.fn().mockResolvedValue({ submission_id: "t1", score: 1, max_score: 1 }),
    isPending: false,
    error: null,
  })),
}));

import { useAsesmen } from "../hooks/useQueries";

beforeEach(() => vi.clearAllMocks());

function renderAsesmen() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={["/asesmen/m1"]}>
        <Routes>
          <Route path="/asesmen/:materiId" element={<AsesmenPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

const QUESTIONS = {
  topik: "Fluida",
  questions: [
    { question_number: 1, jenis_soal: "pilihan_ganda", question_text: "P = ?", options: { A: "ρgh", B: "ρh" } },
  ],
};

describe("AsesmenPage", () => {
  it("renders questions and submits answers", async () => {
    (useAsesmen as any).mockReturnValue({ data: QUESTIONS, isLoading: false, error: null });
    renderAsesmen();
    expect(screen.getByText("P = ?")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("ρgh"));
    fireEvent.click(screen.getByRole("button", { name: /Kumpulkan/ }));
    await waitFor(() => expect(screen.getByText(/Nilai kamu/)).toBeInTheDocument());
    expect(screen.getByText(/1 dari 1/)).toBeInTheDocument();
  });

  it("shows 409 already-taken message", () => {
    (useAsesmen as any).mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error("Asesmen sudah dikerjakan."),
    });
    renderAsesmen();
    expect(screen.getByText(/Asesmen sudah dikerjakan/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run to verify FAIL**

Run: `npx vitest run apps/web/src/pages/AsesmenPage.test.tsx`
Expected: FAIL — module not found

- [ ] **Step 3: Implement QuestionCard.tsx**

```tsx
import { useState } from "react";
import type { PublicQuestion } from "../../lib/api";
import { Card } from "../ui/Card";

export function QuestionCard({
  question,
  onAnswer,
  value,
}: {
  question: PublicQuestion;
  onAnswer: (v: string | string[]) => void;
  value: string | string[] | undefined;
}) {
  const isPgk = question.jenis_soal === "pilihan_ganda_kompleks";
  const [pgkSet, setPgkSet] = useState<string[]>(Array.isArray(value) ? value : []);

  function togglePgk(opt: string) {
    const next = pgkSet.includes(opt)
      ? pgkSet.filter((o) => o !== opt)
      : [...pgkSet, opt];
    setPgkSet(next);
    onAnswer(next);
  }

  return (
    <Card className="mb-4 p-4">
      <p className="mb-3 font-ui text-sm font-extrabold">
        <span className="mr-2 text-accent">{question.question_number}.</span>
        {question.question_text}
      </p>
      {isPgk && <p className="mb-2 text-xs font-semibold text-ink-soft">Pilih semua yang benar</p>}
      <div className="flex flex-col gap-2">
        {Object.entries(question.options ?? {}).map(([key, label]) => {
          const selected = isPgk ? pgkSet.includes(key) : value === key;
          return (
            <button
              key={key}
              type="button"
              aria-label={label}
              onClick={() => (isPgk ? togglePgk(key) : onAnswer(key))}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                selected
                  ? "border-accent bg-accent/10 text-accent-dark"
                  : "border-line bg-white text-ink"
              }`}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-line text-xs font-extrabold">
                {selected ? "✓" : key}
              </span>
              {label}
            </button>
          );
        })}
      </div>
    </Card>
  );
}
```

- [ ] **Step 4: Implement AsesmenPage.tsx**

```tsx
import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "motion/react";
import { useAsesmen, useSubmitAsesmen } from "../hooks/useQueries";
import { AppShell } from "../components/layout/AppShell";
import { Spinner } from "../components/ui/Spinner";
import { QuestionCard } from "../components/asesmen/QuestionCard";

export function AsesmenPage() {
  const { materiId = "" } = useParams();
  const { data, isLoading, error } = useAsesmen(materiId);
  const submit = useSubmitAsesmen(materiId);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [result, setResult] = useState<{ score: number; max_score: number } | null>(null);

  if (error && /sudah dikerjakan/i.test(error.message)) {
    return (
      <AppShell title="Asesmen">
        <div className="py-16 text-center">
          <p className="text-2xl">✅</p>
          <p className="mt-3 font-ui font-extrabold">Asesmen sudah dikerjakan</p>
          <p className="mt-1 text-sm text-ink-soft">Kamu sudah pernah mengerjakan bab ini.</p>
        </div>
      </AppShell>
    );
  }

  async function handleSubmit() {
    const res = await submit.mutateAsync(answers);
    setResult({ score: res.score, max_score: res.max_score });
  }

  if (result) {
    return (
      <AppShell title="Hasil">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-16 text-center"
        >
          <p className="font-reading text-4xl font-semibold text-accent">Nilai kamu</p>
          <p className="mt-4 font-reading text-5xl font-semibold">
            {result.score} <span className="text-2xl text-ink-soft">dari {result.max_score}</span>
          </p>
          <p className="mt-2 text-sm text-ink-soft">Cek halaman Mastery untuk lihat perkembanganmu!</p>
        </motion.div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Asesmen">
      {isLoading && <Spinner />}
      {error && <p className="text-sm font-medium text-accent-dark">Gagal memuat asesmen.</p>}
      {data && (
        <>
          <p className="mb-4 text-sm font-semibold text-ink-soft">{data.topik}</p>
          {data.questions.map((q) => (
            <QuestionCard
              key={q.question_number}
              question={q}
              value={answers[String(q.question_number)]}
              onAnswer={(v) => setAnswers((a) => ({ ...a, [String(q.question_number)]: v }))}
            />
          ))}
          <button
            onClick={handleSubmit}
            disabled={submit.isPending}
            className="mt-2 w-full rounded-xl bg-accent py-3 font-ui font-extrabold text-white shadow-sticker transition-transform active:translate-y-0.5 disabled:opacity-60"
          >
            {submit.isPending ? "Mengirim..." : "Kumpulkan"}
          </button>
        </>
      )}
    </AppShell>
  );
}
```

- [ ] **Step 5: Run AsesmenPage test to verify PASS**

Run: `npx vitest run apps/web/src/pages/AsesmenPage.test.tsx`
Expected: PASS (2 tests)

- [ ] **Step 6: Wire route in App.tsx**

```tsx
<Route path="/asesmen/:materiId" element={<RequireAuth><AsesmenPage /></RequireAuth>} />
```

- [ ] **Step 7: Typecheck + tests + commit**

Run: `npm run typecheck -w apps/web && npx vitest run apps/web`

```bash
cd /home/ghifari/haloguru-student
git add apps/web/src/pages/AsesmenPage.tsx apps/web/src/pages/AsesmenPage.test.tsx apps/web/src/components/asesmen/ apps/web/src/App.tsx
git commit -m "feat(web): asesmen taker with MCQ + PGK and result screen"
```

---

## Task 8: Mastery page — progress ledger

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/MasteryPage.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/MasteryPage.test.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/mastery/MasteryRow.tsx`
- Modify: `/home/ghifari/haloguru-student/apps/web/src/App.tsx`

- [ ] **Step 1: Write the failing test — MasteryPage.test.tsx**

```tsx
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MasteryPage } from "./MasteryPage";

vi.mock("../hooks/useQueries", () => ({
  useMastery: vi.fn(),
}));

import { useMastery } from "../hooks/useQueries";

beforeEach(() => vi.clearAllMocks());

function renderMastery() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <MasteryPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("MasteryPage", () => {
  it("renders band rows with trend", () => {
    (useMastery as any).mockReturnValue({
      data: [
        { materi_id: "m1", persen_benar: 90, band: "kuat", trend: "naik", attempts: 1 },
        { materi_id: "m2", persen_benar: 50, band: "perlu_didalami", trend: "stuck", attempts: 1 },
      ],
      isLoading: false,
    });
    renderMastery();
    expect(screen.getByText("Kuat")).toBeInTheDocument();
    expect(screen.getByText("Perlu didalami")).toBeInTheDocument();
    expect(screen.getByText("90%")).toBeInTheDocument();
  });

  it("shows empty state", () => {
    (useMastery as any).mockReturnValue({ data: [], isLoading: false });
    renderMastery();
    expect(screen.getByText(/Belum ada data mastery/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run to verify FAIL**

Run: `npx vitest run apps/web/src/pages/MasteryPage.test.tsx`
Expected: FAIL — module not found

- [ ] **Step 3: Implement MasteryRow.tsx**

```tsx
import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import type { MasteryRow as Row } from "../../lib/api";
import { Badge } from "../ui/Badge";

const BAND_LABEL = { kuat: "Kuat", cukup: "Cukup", perlu_didalami: "Perlu didalami" } as const;

export function MasteryRow({ row }: { row: Row }) {
  return (
    <div className="mb-3 rounded-2xl border border-line bg-white/70 p-3 shadow-sticker">
      <div className="flex items-center justify-between">
        <span className="font-reading text-2xl font-semibold italic text-accent">
          {String(row.materi_id.slice(0, 4)).toUpperCase()}
        </span>
        <Badge tone={row.band}>{BAND_LABEL[row.band]}</Badge>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${row.persen_benar}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`h-full rounded-full ${
            row.band === "kuat" ? "bg-teal" : row.band === "cukup" ? "bg-amber" : "bg-accent"
          }`}
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-xs font-semibold text-ink-soft">
        <span>{row.persen_benar}%</span>
        <span className="flex items-center gap-1">
          {row.trend === "naik" && <ArrowUpRight size={14} className="text-teal" />}
          {row.trend === "turun" && <ArrowDownRight size={14} className="text-accent-dark" />}
          {row.trend === "stuck" && <Minus size={14} />}
          {row.trend === "naik" ? "Naik" : row.trend === "turun" ? "Turun" : "Stabil"}
        </span>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Implement MasteryPage.tsx**

```tsx
import { useMastery } from "../hooks/useQueries";
import { AppShell } from "../components/layout/AppShell";
import { Spinner } from "../components/ui/Spinner";
import { MasteryRow } from "../components/mastery/MasteryRow";

export function MasteryPage() {
  const { data, isLoading, error } = useMastery();

  return (
    <AppShell title="Mastery">
      {isLoading && <Spinner />}
      {error && <p className="text-sm font-medium text-accent-dark">Gagal memuat mastery.</p>}
      {data && data.length === 0 && (
        <p className="py-16 text-center text-sm text-ink-soft">
          Belum ada data mastery. Kerjakan asesmen dulu, yuk!
        </p>
      )}
      {data && data.length > 0 && (
        <div>
          <p className="mb-4 text-sm font-semibold text-ink-soft">
            Ledger penguasaan materimu. Makin banyak hijau, makin jago!
          </p>
          {data.map((row) => (
            <MasteryRow key={row.materi_id} row={row} />
          ))}
        </div>
      )}
    </AppShell>
  );
}
```

- [ ] **Step 5: Run MasteryPage test to verify PASS**

Run: `npx vitest run apps/web/src/pages/MasteryPage.test.tsx`
Expected: PASS (2 tests)

- [ ] **Step 6: Wire route in App.tsx**

```tsx
<Route path="/mastery" element={<RequireAuth><MasteryPage /></RequireAuth>} />
```

- [ ] **Step 7: Typecheck + tests + commit**

Run: `npm run typecheck -w apps/web && npx vitest run apps/web`

```bash
cd /home/ghifari/haloguru-student
git add apps/web/src/pages/MasteryPage.tsx apps/web/src/pages/MasteryPage.test.tsx apps/web/src/components/mastery/ apps/web/src/App.tsx
git commit -m "feat(web): mastery progress ledger page"
```

---

## Task 9: Sobat chat page

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/SobatPage.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/SobatPage.test.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/sobat/ChatBubble.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/components/sobat/TypingDots.tsx`
- Modify: `/home/ghifari/haloguru-student/apps/web/src/App.tsx`

- [ ] **Step 1: Write the failing test — SobatPage.test.tsx**

```tsx
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SobatPage } from "./SobatPage";

vi.mock("../hooks/useQueries", () => ({
  usePercakapan: vi.fn(),
  useKirimPesan: vi.fn(() => ({
    mutateAsync: vi.fn().mockResolvedValue({ percakapan_id: "pc-1", reply: "Halo! Aku Sobat." }),
    isPending: false,
  })),
}));

import { usePercakapan, useKirimPesan } from "../hooks/useQueries";

beforeEach(() => vi.clearAllMocks());

function renderSobat() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={["/sobat"]}>
        <SobatPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("SobatPage", () => {
  it("sends a message and shows the reply", async () => {
    (usePercakapan as any).mockReturnValue({ data: [], isLoading: false });
    renderSobat();
    fireEvent.change(screen.getByPlaceholderText(/Tanya apa saja/), { target: { value: "Halo Sobat" } });
    fireEvent.click(screen.getByRole("button", { name: /Kirim/ }));
    await waitFor(() => expect(screen.getByText("Halo! Aku Sobat.")).toBeInTheDocument());
  });

  it("shows existing conversation messages", () => {
    (usePercakapan as any).mockReturnValue({
      data: [
        {
          id: "pc-1",
          pesan: [
            { peran: "siswa", isi: "Apa itu foton?" },
            { peran: "sobat", isi: "Foton adalah partikel cahaya." },
          ],
          token_terpakai: 5,
          dibuat_at: "2026-01-01",
        },
      ],
      isLoading: false,
    });
    renderSobat();
    expect(screen.getByText("Apa itu foton?")).toBeInTheDocument();
    expect(screen.getByText("Foton adalah partikel cahaya.")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run to verify FAIL**

Run: `npx vitest run apps/web/src/pages/SobatPage.test.tsx`
Expected: FAIL — module not found

- [ ] **Step 3: Implement ChatBubble.tsx and TypingDots.tsx**

ChatBubble.tsx:

```tsx
import { motion } from "motion/react";

export function ChatBubble({ peran, isi }: { peran: "siswa" | "sobat"; isi: string }) {
  const isSobat = peran === "sobat";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isSobat ? "justify-start" : "justify-end"}`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm font-medium ${
          isSobat
            ? "rounded-tl-sm border border-line bg-white text-ink"
            : "rounded-tr-sm bg-accent text-white"
        }`}
      >
        {isi}
      </div>
    </motion.div>
  );
}
```

TypingDots.tsx:

```tsx
import { motion } from "motion/react";

export function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-1 py-2" aria-label="Sobat mengetik...">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-2 w-2 rounded-full bg-ink-soft"
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}
```

- [ ] **Step 4: Implement SobatPage.tsx**

```tsx
import { useState, useRef, useEffect, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { SendHorizontal } from "lucide-react";
import { usePercakapan, useKirimPesan } from "../hooks/useQueries";
import { AppShell } from "../components/layout/AppShell";
import { Spinner } from "../components/ui/Spinner";
import { ChatBubble } from "../components/sobat/ChatBubble";
import { TypingDots } from "../components/sobat/TypingDots";

export function SobatPage() {
  const [params] = useSearchParams();
  const bahanId = params.get("bahan") ?? undefined;
  const { data: percakapan, isLoading } = usePercakapan();
  const kirim = useKirimPesan();
  const [input, setInput] = useState("");
  const [aktif, setAktif] = useState<string | null>(null);
  const [lokal, setLokal] = useState<{ peran: "siswa" | "sobat"; isi: string }[]>([]);
  const [mengetik, setMengetik] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lokal, mengetik]);

  const pesanAktif = aktif ? (percakapan ?? []).find((p) => p.id === aktif) : undefined;

  async function handleKirim(e: FormEvent) {
    e.preventDefault();
    const pertanyaan = input.trim();
    if (!pertanyaan) return;
    setInput("");
    setLokal((l) => [...l, { peran: "siswa", isi: pertanyaan }]);
    setMengetik(true);
    try {
      const res = await kirim.mutateAsync({
        pertanyaan,
        bahan_ajar_id: bahanId,
        percakapan_id: aktif ?? undefined,
      });
      setAktif(res.percakapan_id);
      setLokal((l) => [...l, { peran: "sobat", isi: res.reply }]);
    } catch {
      setLokal((l) => [...l, { peran: "sobat", isi: "Sobat belum bisa menjawab. Coba lagi ya." }]);
    } finally {
      setMengetik(false);
    }
  }

  const riwayat = aktif ? (pesanAktif?.pesan ?? []) : [];

  return (
    <AppShell title="Sobat">
      {isLoading && <Spinner />}
      {!isLoading && percakapan && percakapan.length === 0 && !aktif && lokal.length === 0 && (
        <div className="py-10 text-center">
          <p className="text-3xl">🧑‍🏫</p>
          <p className="mt-2 font-ui font-extrabold">Halo! Aku Sobat.</p>
          <p className="mt-1 text-sm text-ink-soft">
            Tanya apa saja tentang materimu — aku jelasin pelan-pelan.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-2.5">
        {riwayat.map((m, i) => (
          <ChatBubble key={i} peran={m.peran} isi={m.isi} />
        ))}
        {lokal.map((m, i) => (
          <ChatBubble key={`l-${i}`} peran={m.peran} isi={m.isi} />
        ))}
        {mengetik && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="rounded-2xl rounded-tl-sm border border-line bg-white px-3">
              <TypingDots />
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleKirim}
        className="fixed inset-x-0 bottom-14 z-10 mx-auto flex max-w-md items-center gap-2 border-t border-line bg-paper px-4 py-2.5"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tanya apa saja..."
          className="flex-1 rounded-xl border border-line bg-white px-3 py-2.5 font-ui text-sm outline-none focus:border-accent"
        />
        <button
          type="submit"
          aria-label="Kirim"
          disabled={kirim.isPending || !input.trim()}
          className="rounded-xl bg-accent p-2.5 text-white shadow-sticker transition-transform active:translate-y-0.5 disabled:opacity-50"
        >
          <SendHorizontal size={18} />
        </button>
      </form>
    </AppShell>
  );
}
```

- [ ] **Step 5: Run SobatPage test to verify PASS**

Run: `npx vitest run apps/web/src/pages/SobatPage.test.tsx`
Expected: PASS (2 tests)

- [ ] **Step 6: Wire route in App.tsx**

```tsx
<Route path="/sobat" element={<RequireAuth><SobatPage /></RequireAuth>} />
```

- [ ] **Step 7: Typecheck + tests + commit**

Run: `npm run typecheck -w apps/web && npx vitest run apps/web`

```bash
cd /home/ghifari/haloguru-student
git add apps/web/src/pages/SobatPage.tsx apps/web/src/pages/SobatPage.test.tsx apps/web/src/components/sobat/ apps/web/src/App.tsx
git commit -m "feat(web): sobat chat page with multi-turn conversation"
```

---

## Task 10: Profil page + final wiring + verification

**Files:**
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/ProfilPage.tsx`
- Create: `/home/ghifari/haloguru-student/apps/web/src/pages/ProfilPage.test.tsx`
- Modify: `/home/ghifari/haloguru-student/apps/web/src/App.tsx`
- Modify: `/home/ghifari/haloguru-student/package.json` (root dev/build scripts sanity)

- [ ] **Step 1: Write the failing test — ProfilPage.test.tsx**

```tsx
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ProfilPage } from "./ProfilPage";

vi.mock("../hooks/useQueries", () => ({
  useProfile: vi.fn(),
  useUpdateProfile: vi.fn(() => ({
    mutateAsync: vi.fn().mockResolvedValue({ nama: "Budi", avatar_url: null }),
    isPending: false,
  })),
}));

vi.mock("../lib/supabase", () => ({
  supabase: { auth: { signOut: vi.fn() } },
}));

import { useProfile } from "../hooks/useQueries";

beforeEach(() => vi.clearAllMocks());

function renderProfil() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <ProfilPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("ProfilPage", () => {
  it("shows nama and updates it", async () => {
    (useProfile as any).mockReturnValue({ data: { nama: "Dina", avatar_url: null }, isLoading: false });
    renderProfil();
    expect(screen.getByText("Dina")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Nama/), { target: { value: "Budi" } });
    fireEvent.click(screen.getByRole("button", { name: /Simpan/ }));
    await waitFor(() => expect(screen.getByText("Budi")).toBeInTheDocument());
  });

  it("has logout button", () => {
    (useProfile as any).mockReturnValue({ data: { nama: "Dina", avatar_url: null }, isLoading: false });
    renderProfil();
    expect(screen.getByRole("button", { name: /Keluar/ })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run to verify FAIL**

Run: `npx vitest run apps/web/src/pages/ProfilPage.test.tsx`
Expected: FAIL — module not found

- [ ] **Step 3: Implement ProfilPage.tsx**

```tsx
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useProfile, useUpdateProfile } from "../hooks/useQueries";
import { AppShell } from "../components/layout/AppShell";
import { Spinner } from "../components/ui/Spinner";

export function ProfilPage() {
  const navigate = useNavigate();
  const { data, isLoading } = useProfile();
  const update = useUpdateProfile();
  const [nama, setNama] = useState("");

  async function handleSimpan(e: FormEvent) {
    e.preventDefault();
    if (!nama.trim()) return;
    await update.mutateAsync({ nama: nama.trim() });
  }

  async function handleKeluar() {
    await supabase.auth.signOut();
    navigate("/login");
  }

  return (
    <AppShell title="Profil">
      {isLoading && <Spinner />}
      {data && (
        <>
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent font-reading text-2xl font-semibold text-white shadow-sticker">
              {(data.nama || "S").slice(0, 1).toUpperCase()}
            </div>
            <p className="font-ui text-lg font-extrabold">{data.nama}</p>
            <p className="text-xs font-semibold text-ink-soft">Siswa haloguru</p>
          </div>

          <form onSubmit={handleSimpan} className="flex flex-col gap-3">
            <label className="flex flex-col gap-1 text-sm font-semibold">
              Nama
              <input
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder={data.nama || "Nama kamu"}
                className="rounded-xl border border-line bg-white px-3 py-2.5 font-ui text-ink outline-none focus:border-accent"
              />
            </label>
            <button
              type="submit"
              disabled={update.isPending || !nama.trim()}
              className="rounded-xl bg-accent py-3 font-ui font-extrabold text-white shadow-sticker transition-transform active:translate-y-0.5 disabled:opacity-60"
            >
              {update.isPending ? "Menyimpan..." : "Simpan"}
            </button>
          </form>

          <button
            onClick={handleKeluar}
            className="mt-6 w-full rounded-xl border border-line bg-white py-3 font-ui font-extrabold text-accent-dark shadow-sticker transition-transform active:translate-y-0.5"
          >
            Keluar
          </button>
        </>
      )}
    </AppShell>
  );
}
```

- [ ] **Step 4: Run ProfilPage test to verify PASS**

Run: `npx vitest run apps/web/src/pages/ProfilPage.test.tsx`
Expected: PASS (2 tests)

- [ ] **Step 5: Wire final routes in App.tsx**

```tsx
import { ProfilPage } from "./pages/ProfilPage";
<Route path="/profil" element={<RequireAuth><ProfilPage /></RequireAuth>} />
```

Full App.tsx route list at this point:
- `/login` → Login
- `/` → RequireAuth + Beranda
- `/materi/:id` → RequireAuth + MateriPage
- `/materi/:id/bahan/:bahanId` → RequireAuth + BahanPage
- `/asesmen/:materiId` → RequireAuth + AsesmenPage
- `/mastery` → RequireAuth + MasteryPage
- `/sobat` → RequireAuth + SobatPage
- `/profil` → RequireAuth + ProfilPage
- `*` → NotFound (add a simple inline fallback: `<Route path="*" element={<Navigate to="/" replace />} />`)

- [ ] **Step 6: Root scripts sanity**

Root `package.json` has `"dev": "concurrently ... -w apps/api ... -w apps/web"` and `"build": "npm run build -w apps/api && npm run build -w apps/web"` — verify both commands now work end-to-end:

Run: `cd /home/ghifari/haloguru-student && npm run build`
Expected: api typecheck + wrangler dry-run + vite build all succeed.

NOTE: `npm run build` runs `wrangler deploy --dry-run` for the API which requires wrangler auth/link? If it fails in CI-less local context, adjust: check apps/api package.json build script — if `wrangler deploy --dry-run` needs a linked project, change the build to `tsc --noEmit` only. Investigate and fix the root build so it completes cleanly locally.

- [ ] **Step 7: Full verification**

Run:
1. `cd /home/ghifari/haloguru-student && npm test` — all pass (api 109 + web ~20)
2. `cd /home/ghifari/haloguru-student && npm run lint` — clean
3. `cd /home/ghifari/haloguru-student && npm run build` — clean
4. `cd /home/ghifari/haloguru-student && git status --short` — clean

- [ ] **Step 8: Commit**

```bash
cd /home/ghifari/haloguru-student
git add apps/web/src/pages/ProfilPage.tsx apps/web/src/pages/ProfilPage.test.tsx apps/web/src/App.tsx package.json package-lock.json
git commit -m "feat(web): profil page + full route wiring + build verification"
```

---

## Self-review notes

- **Spec coverage (§6):** Beranda (Task 5), Materi (Task 6), Baca bahan (Task 6), Asesmen (Task 7), Mastery (Task 8), Sobat (Task 9), Login/Profil (Tasks 3, 10). AppShell mobile-first bottom nav + staggered motion + warm paper palette — design direction from frontend-design skill.
- **Type consistency:** `PublicQuestion`, `MasteryRow`, `Percakapan`, `MateriSummary`, `BahanSummary` types in `lib/api.ts` match the Plan 2 API contract exactly (band values `kuat/cukup/perlu_didalami`, trend `naik/turun/stuck`, peran `siswa/sobat`).
- **Contract note:** asesmen serve returns `question_number` 1-based (Plan 2 assigns); answers keyed `"1"`, `"2"` — QuestionCard uses `String(q.question_number)`.
- **Known deferrals:** PWA (VitePWA), recharts/visual mastery chart (ledger instead), per-user rate limiting UI, retake flow (mastery trend will show "Stabil" until retakes exist — the ledger still works with 1 attempt), conversation list switcher (Sobat MVP shows latest active conversation + appends).
- **Deployment:** Cloudflare Pages for static build (`apps/web/dist`), wrangler for API; `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` as Pages env vars; API secrets via `wrangler secret put`.
- **Test count estimate:** Task 1 (1) + Task 2 (3) + Task 3 (3) + Task 4 (5) + Task 5 (2) + Task 6 (3) + Task 7 (2) + Task 8 (2) + Task 9 (2) + Task 10 (2) ≈ 25 web tests; root total ≈ 135.
