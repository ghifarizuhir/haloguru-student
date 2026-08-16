# haloguru-student — Design: Student-Only AI Learning App

**Date:** 2026-08-16 · **Status:** Approved · **Owner:** Ghifari
**Repo:** `/home/ghifari/haloguru-student` (monorepo npm, baru)

---

## 1. Context

Simplify the business model: focus **100% on the student**. No guru, no kelas, no
enrollment, no org tenancy, no subscription, no appointment. A standalone student
app where a siswa can learn, take asesmen, chat with an AI coach (Sobat), and see
a per-topic mastery picture — without any teacher in the loop.

Bersih dari model bisnis guru; konten berasal dari corpus seed AI-generated
(`docs/seed/` di repo haloguru) yang sudah ada. Nama tetap "haloguru".

## 2. Keputusan yang dikunci (hasil brainstorming 2026-08-16)

| # | Keputusan | Pilihan |
|---|---|---|
| 1 | Sumber konten | Hybrid: seed corpus sebagai dasar + AI isi celah |
| 2 | Struktur materi | Modul ajar = payung bab, bahan ajar = sub-topik |
| 3 | Arsitektur | Backend baru terpisah total (bukan reuse Express) |
| 4 | Stack | Backend **Hono**, Frontend **Vite + React 19** |
| 5 | Database | **Supabase project baru** + Supabase Auth |
| 6 | Auth | Supabase Auth (email + Google) |
| 7 | Monetisasi | **Gratis dulu** — tidak ada subscription/payment di MVP |
| 8 | Fitur MVP | **Materi + Asesmen + Sobat + Mastery** (Riwayat/Profil bonus kecil) |
| 9 | AI | Adopsi pola `packages/ai` haloguru: factory provider, retry, cost, structured output; **scoped retrieval** atas konten seed |
| 10 | Mapel MVP | **Fisika + Matematika** (52 modul, 269 bahan ajar, 39 bank soal) |
| 11 | Branding | Tetap "haloguru" |
| 12 | Deploy | **Cloudflare Workers** (API) + **Cloudflare Pages** (frontend) |
| 13 | Struktur repo | Monorepo npm: `apps/api`, `apps/web`, `packages/contracts`, `packages/seed` |
| 14 | Seleksi konten | Tidak ada kurasi tambahan — semua bahan ajar seed masuk sebagai materi |

## 3. Arsitektur

```
Browser (siswa)
  └─ Vite React SPA (apps/web) → Cloudflare Pages
       └─ semua /api → Hono API (apps/api) → Cloudflare Workers
            └─ Supabase Auth (login) + Supabase DB (project baru, RLS)
```

- **Tidak ada** kelas, guru, enrollment, org, subscription, appointment, marketplace.
- **Auth:** Supabase Auth (email + Google), JWT → middleware Hono verifikasi →
  `req.supabase` (RLS-scoped client). Pola yang sama dengan haloguru.
- **AI:** Gemini via `@haloguru/ai`-style abstraction (diadopsi, disesuaikan).
  Scoped retrieval atas materi/bahan yang sedang dibaca siswa.

## 4. Data Model (Supabase project baru)

```
materi (modul ajar sebagai payung)
  id, mapel, fase, bab (judul), urutan, isi (markdown), created_at

bahan_ajar (sub-topik di dalam modul)
  id, materi_id → materi, judul, urutan, isi (markdown), mapel, fase

bank_soal (soal per topik)
  id, materi_id → materi, topik, soal (JSON array), created_at

asesmen_taken (hasil siswa)
  id, user_id, materi_id, skor, max_skor, jawaban (JSON), dikerjakan_at

mastery_snapshot (per-topik, per-siswa)
  id, user_id, materi_id, persen_benar, band (kuat/cukup/perlu_didalami), dibuat_at

coach_riwayat (percakapan Sobat)
  id, user_id, materi_id (nullable), pesan (JSON), token_terpakai, dibuat_at
```

- RLS: materi/bahan/bank_soal readable untuk semua user terautentikasi; tabel siswa
  hanya untuk pemiliknya.
- Tidak ada tabel guru/kelas/subscription.

## 5. API (Hono) — Route & Domain

Semua di bawah `/api`, auth middleware `requireAuth`:

| Method | Path | Fungsi | Domain |
|---|---|---|---|
| GET | `/api/materi` | Daftar materi (payung) per mapel/fase | materi |
| GET | `/api/materi/:id` | Detail materi + daftar bahan ajar | materi |
| GET | `/api/materi/:id/bahan` | Daftar bahan ajar dalam materi | materi |
| GET | `/api/materi/bahan/:bahanId` | Detail satu bahan ajar (markdown) | materi |
| GET | `/api/asesmen/:materiId` | Soal asesmen (tanpa kunci) | asesmen |
| POST | `/api/asesmen/:materiId/submit` | Submit → skor + snapshot mastery | asesmen |
| GET | `/api/mastery` | Snapshot per-topik + tren | mastery |
| GET | `/api/coach/percakapan` | Daftar percakapan Sobat | coach |
| POST | `/api/coach` | Kirim pesan ke Sobat (scoped) | coach |
| GET | `/api/profile` | Profil siswa | profile |
| PUT | `/api/profile` | Update profil | profile |
| GET | `/api/history` | Riwayat asesmen | riwayat |

### Alur asesmen

1. GET asesmen: soal dari `bank_soal` (tanpa kunci), cek belum ada submission
   (anti duplikat, 409 bila sudah).
2. POST submit: kunci dibaca via service-role, grading server-side, insert
   `asesmen_taken`, bangun `mastery_snapshot` per-topik (persen → band).
3. GET mastery: gabungan snapshot → pandangan per-topik + tren (naik/stuck/turun).

### Sobat (scoped retrieval)

1. Chat dalam konteks satu bahan ajar (materi_id opsional).
2. Server ambil isi bahan ajar → konteks AI.
3. Prompt: jelaskan hanya dari konteks, tolak di luar topik, bahasa Indonesia,
   tone mengajar.
4. Riwayat disimpan ringkas; token usage dicatat per percakapan.

### Error handling

- Domain functions throw `AppError(status, message)` → Hono error middleware →
  `{ error: string }` (Indonesia). 404 tidak ditemukan, 409 sudah dikerjakan,
  401/403 auth.

## 6. Frontend (apps/web — Vite + React 19, Tailwind 4, mobile-first)

| Route | Halaman | Konten |
|---|---|---|
| `/` | Beranda | Pilih mapel → daftar materi (bab) per fase |
| `/materi/:id` | Materi | Daftar bahan ajar + tombol asesmen + tombol Sobat |
| `/materi/:id/bahan/:bahanId` | Baca bahan | Markdown (react-markdown + remark-gfm) + Sobat kontekstual |
| `/asesmen/:materiId` | Kerjakan | Soal MCQ/isian → submit → skor + umpan balik |
| `/mastery` | Mastery | Peta per-topik + tren |
| `/sobat` | Sobat chat | Chat AI konteks bahan aktif |
| `/login`, `/profil` | Auth + profil | Supabase Auth |

- Komponen shared: `AppShell` (nav bawah mobile-first), `Badge`, `Card`, `Spinner` —
  Tailwind 4, adopsi ringan dari `packages/ui` haloguru.
- Mobile-first (siswa SMP/SMA pakai HP).

## 7. Seed pipeline

1. `packages/seed/` — salinan konten fisika + matematika dari `docs/seed/`
   (modul_ajar 52, bahan_ajar 269, bank_soal 39) + `manifest.json` (metadata:
   mapel, fase, judul, urutan, relasi modul→bahan).
2. `apps/api/scripts/seed.ts` — baca manifest → upsert ke Supabase via
   service-role. Idempotent by `mapel+fase+slug`.
3. Dijalankan manual saat setup / konten diperbarui. Tanpa pipeline otomatis di MVP.

## 8. Testing (vitest, TDD)

- Domain unit tests (grading, mastery band, scoped coach context) + mock client.
- Router tests (`app.request()` + mock DB).
- Frontend tests untuk flow kritis (asesmen, mastery render, chat).
- Coverage threshold realistis untuk MVP (ditentukan saat plan).

## 9. Struktur repo final

```
haloguru-student/
  apps/
    api/        # Hono (Cloudflare Workers) — src/index.ts, domains/, middleware/
    web/        # Vite React 19 + Tailwind 4 — src/pages/, components/, lib/
  packages/
    contracts/  # zod schemas shared (api + web)
    seed/       # konten fisika + matematika + manifest
  package.json  # npm workspaces
  wrangler.toml # (api) Cloudflare Workers
  vite.config.ts (web)
```

## 10. Non-goals MVP

- Guru portal, kelas, enrollment, org tenancy, subscription/payment, appointment,
  marketplace, jurnal, notifikasi.
- Mapel selain fisika + matematika.
- Open-domain AI chat (anti-cheat + cost).
- Pipeline ingest otomatis / content versioning.
