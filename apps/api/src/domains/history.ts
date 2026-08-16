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
