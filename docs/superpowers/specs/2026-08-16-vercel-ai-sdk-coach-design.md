# Migrasi Coach ke Vercel AI SDK (Multi-Provider)

Tanggal: 2026-08-16
Status: Disetujui

## Ringkasan

Ganti implementasi AI pada fitur coach (Sobat) dari provider Gemini REST langsung
(`createGeminiProvider`) menjadi Vercel AI SDK dengan dukungan multi-provider:
DeepSeek (default), Gemini, OpenAI, dan Anthropic. Non-streaming dulu
(`generateText`); abstraksi `AiProvider` dibuang dan AI SDK dipakai langsung.

## Arsitektur

- `apps/api/src/infrastructure/ai.ts` menjadi factory `createModel(env): LanguageModel`
  yang memilih provider berdasarkan `env.AI_PROVIDER`.
- `apps/api/src/domains/coach.ts` memanggil `generateText` dari package `ai` secara
  langsung. Prompt building (system prompt, konteks, riwayat) tidak berubah.
- `apps/api/src/routes/coach.ts` membuat model via `createModel(c.env)` lalu
  meneruskannya ke `coachReply(model, input)`. Error handling 502 tidak berubah.

## Env vars

`SupabaseEnv` (`apps/api/src/infrastructure/supabase.ts`) diperluas. Semua field
opsional; `createModel` melempar error bila API key provider aktif kosong.

| Provider | Env vars | Model default |
|---|---|---|
| `AI_PROVIDER` (switch) | — | `"deepseek"` |
| DeepSeek | `DEEPSEEK_API_KEY`, `DEEPSEEK_MODEL` | `deepseek-chat` |
| Gemini | `GEMINI_API_KEY`, `GEMINI_MODEL` (sudah ada) | `gemini-2.5-flash` |
| OpenAI | `OPENAI_API_KEY`, `OPENAI_MODEL` | `gpt-4o-mini` |
| Anthropic | `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL` | `claude-3-5-haiku-latest` |

Catatan: `AI_PROVIDER` sudah ada di `wrangler.toml` (bernilai `gemini`); akan
diubah ke `deepseek` karena DeepSeek menjadi default. API key DeepSeek ditambahkan
ke `.dev.vars` (secret).

## Dependencies baru (apps/api)

- `ai` (Vercel AI SDK v5)
- `@ai-sdk/openai-compatible` (DeepSeek, baseURL `https://api.deepseek.com`)
- `@ai-sdk/google`
- `@ai-sdk/openai`
- `@ai-sdk/anthropic`

Semua provider AI SDK memakai `fetch`, sehingga aman di runtime Cloudflare Workers.

## Perubahan file

### `apps/api/src/infrastructure/ai.ts`

Hapus: `AiProvider`, `ChatInput`, `ChatOutput`, `GeminiOptions`, `createGeminiProvider`.

Tambahkan `createModel(env)`:

- `deepseek`: `createOpenAICompatible({ name: "deepseek", baseURL: "https://api.deepseek.com", apiKey: env.DEEPSEEK_API_KEY })(env.DEEPSEEK_MODEL ?? "deepseek-chat")`
- `gemini`: `createGoogleGenerativeAI({ apiKey: env.GEMINI_API_KEY })(env.GEMINI_MODEL ?? "gemini-2.5-flash")`
- `openai`: `createOpenAI({ apiKey: env.OPENAI_API_KEY })(env.OPENAI_MODEL ?? "gpt-4o-mini")`
- `anthropic`: `createAnthropic({ apiKey: env.ANTHROPIC_API_KEY })(env.ANTHROPIC_MODEL ?? "claude-3-5-haiku-latest")`
- Tidak dikenal: throw `AI_PROVIDER tidak didukung: <value>`
- API key kosong: throw dengan pesan jelas.

### `apps/api/src/domains/coach.ts`

`coachReply(model: LanguageModel, input)` memanggil:

```ts
generateText({
  model,
  instructions: SYSTEM_PROMPT,
  prompt,
  temperature: 0.4,
  maxOutputTokens: 1024,
  maxRetries: 2,
})
```

Return `{ reply: text.trim(), tokens: result.usage?.totalTokens ?? 0 }`.
Jika reply kosong setelah trim: throw `AI mengembalikan jawaban kosong.`
(sama seperti perilaku saat ini).

### `apps/api/src/routes/coach.ts`

- Ganti `createGeminiProvider` dengan `createModel`.
- Hapus pemakaian `GEMINI_MODEL` di route (model sudah dikonfigurasi di factory).
- Tidak ada perubahan lain (logika riwayat, persistensi, response tetap).

### `apps/api/src/infrastructure/supabase.ts`

Perluas `SupabaseEnv` dengan field env AI di atas (semua opsional).

## Error handling

- Retry otomatis oleh AI SDK: `maxRetries: 2` untuk error 429/5xx — setara
  dengan perilaku retry saat ini. Error 4xx tidak di-retry.
- Route tetap menangkap error `generateText` dan mengembalikan
  `502 { error: "Sobat belum bisa menjawab. Coba lagi." }`.

## Testing

- `apps/api/src/infrastructure/ai.test.ts` — ditulis ulang: test pemilihan
  provider per cabang `AI_PROVIDER` (mock package provider, assert argumen
  factory), termasuk kasus API key kosong dan provider tidak dikenal.
- `apps/api/src/domains/coach.test.ts` — baru: mock `generateText` dari `ai`,
  assert system+prompt yang dikirim, return tokens, throw pada reply kosong.
- `apps/api/src/routes/coach.test.ts` — mock `../infrastructure/ai.js` diubah
  dari `createGeminiProvider` ke `createModel`; kasus lainnya tidak berubah.
- `apps/api/src/middleware/auth.test.ts` — update `TEST_ENV` bila `SupabaseEnv`
  berubah (field baru opsional, sehingga kemungkinan tidak perlu).

## Non-goals

- Streaming (SSE) — ditunda; UI web dan kontrak API tidak berubah.
- Perubahan prompt/system prompt — tidak berubah.
- Perubahan kontrak API / web client — tidak berubah.
