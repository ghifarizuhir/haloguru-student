# haloguru-student — Setup

Student-only AI learning app: **apps/api** (Hono on Cloudflare Workers) + **apps/web** (Vite React) + **packages/** (contracts, seed content).

## 1. Prasyarat

- Node 20+ · npm
- Supabase CLI terautentikasi (`npx supabase login`)
- Project Supabase (ref: `qvbaphqbxbknyecogabn`) — sudah dibuat

## 2. Konfigurasi

### API (`apps/api/.dev.vars` — sudah diisi, jangan di-commit)

```
SUPABASE_URL=https://qvbaphqbxbknyecogabn.supabase.co
SUPABASE_ANON_KEY=<anon key>
SUPABASE_SERVICE_ROLE_KEY=<service role key>
GEMINI_API_KEY=<isi untuk mengaktifkan Sobat>
GEMINI_MODEL=gemini-2.5-flash
```

### Web (`apps/web/.env.local` — sudah diisi)

```
VITE_SUPABASE_URL=https://qvbaphqbxbknyecogabn.supabase.co
VITE_SUPABASE_ANON_KEY=<anon key>
```

## 3. Database (sudah dilakukan)

```bash
npx supabase link --project-ref qvbaphqbxbknyecogabn
npx supabase db query --linked -f supabase/migrations/0001_init.sql
SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npm run seed   # 52 materi, 227 bahan, 39 bank soal
```

## 4. Auth providers (dashboard Supabase)

- **Email**: aktifkan di Authentication → Providers → Email (matikan "Confirm email" untuk MVP, atau pertahankan)
- **Google**: Authentication → Providers → Google, isi Client ID + Secret, tambahkan `http://localhost:5173` ke redirect URLs

## 5. Jalankan (dev)

```bash
npm run dev        # API :8787 (wrangler) + web :5173 (vite, proxy /api)
```

## 6. Deploy (prod)

```bash
cd apps/api && wrangler secret put GEMINI_API_KEY && wrangler deploy
# web: build → Cloudflare Pages (apps/web/dist), env VITE_SUPABASE_*
```
