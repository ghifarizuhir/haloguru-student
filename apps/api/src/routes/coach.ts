import { Hono } from "hono";
import type { AppEnv } from "../app.js";
import { buildCoachContext, coachReply } from "../domains/coach.js";
import { createGeminiProvider } from "../infrastructure/ai.js";
import { coachMessageSchema } from "@haloguru-student/contracts";

export const coachRoute = new Hono<AppEnv>();

coachRoute.post("/", async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "Pesan tidak valid." }, 400);
  }
  const parsed = coachMessageSchema.safeParse(body);
  if (!parsed.success) return c.json({ error: "Pesan tidak valid." }, 400);
  const { pertanyaan, bahan_ajar_id, percakapan_id } = parsed.data;

  let konteks;
  if (bahan_ajar_id) {
    konteks = await buildCoachContext(c.var.supabase, bahan_ajar_id);
  }

  // Read accumulated history first so the AI gets multi-turn context.
  const service = c.var.service;
  let riwayat: { peran: "siswa" | "sobat"; isi: string }[] = [];
  let existingPesan: { peran: string; isi: string; waktu?: string }[] = [];
  let prevTokens = 0;
  let percakapanId = percakapan_id;

  if (percakapanId) {
    const { data: existing, error: readErr } = await service
      .from("coach_riwayat")
      .select("pesan, token_terpakai")
      .eq("id", percakapanId)
      .eq("user_id", c.var.userId)
      .maybeSingle();
    if (readErr) throw new Error(readErr.message);
    if (!existing) {
      return c.json({ error: "Percakapan tidak ditemukan." }, 404);
    }
    existingPesan = Array.isArray(existing.pesan) ? existing.pesan : [];
    riwayat = existingPesan.map((m) => ({
      peran: m.peran as "siswa" | "sobat",
      isi: m.isi,
    }));
    prevTokens = Number(existing.token_terpakai ?? 0);
  }

  const model = c.env.GEMINI_MODEL ?? "gemini-2.5-flash";
  const provider = createGeminiProvider(c.env.GEMINI_API_KEY, model);
  let reply: string;
  let tokens: number;
  try {
    const out = await coachReply(provider, {
      pertanyaan,
      konteks: konteks ?? { label: "", content: "" },
      riwayat,
    });
    reply = out.reply;
    tokens = out.tokens;
  } catch {
    return c.json({ error: "Sobat belum bisa menjawab. Coba lagi." }, 502);
  }

  // Persist conversation via service client (RLS has owner-insert only).
  const sekarang = new Date().toISOString();
  const pesanBaru = [
    ...existingPesan,
    { peran: "siswa", isi: pertanyaan, waktu: sekarang },
    { peran: "sobat", isi: reply, waktu: sekarang },
  ];

  if (percakapanId) {
    const { error: updErr } = await service
      .from("coach_riwayat")
      .update({ pesan: pesanBaru, token_terpakai: prevTokens + tokens })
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
        pesan: pesanBaru,
        token_terpakai: tokens,
      })
      .select("id")
      .single();
    if (insErr) throw new Error(insErr.message);
    percakapanId = data.id;
  }

  return c.json({ percakapan_id: percakapanId, reply });
});

coachRoute.get("/percakapan", async (c) => {
  const { data, error } = await c.var.supabase
    .from("coach_riwayat")
    .select("id, pesan, token_terpakai, dibuat_at")
    .eq("user_id", c.var.userId)
    .order("dibuat_at", { ascending: false });
  if (error) throw new Error(error.message);
  return c.json({ data: data ?? [] });
});
