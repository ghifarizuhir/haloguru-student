import type { SupabaseClient } from "@supabase/supabase-js";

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

export interface MasteryRow {
  materi_id: string;
  bab: string;
  mapel: string;
  fase: string;
  persen_benar: number;
  band: MasteryBand;
  trend: "naik" | "turun" | "stuck";
  attempts: number;
  terakhir_dikerjakan: string;
}

export async function listMastery(client: SupabaseClient, userId: string): Promise<MasteryRow[]> {
  const { data, error } = await client
    .from("mastery_snapshot")
    .select("id, materi_id, persen_benar, band, dibuat_at, materi(bab, mapel, fase)")
    .eq("user_id", userId)
    .order("dibuat_at", { ascending: true });
  if (error) throw new Error(error.message);

  const byMateri = new Map<
    string,
    { persen: number; band: MasteryBand; dibuat: string; bab: string; mapel: string; fase: string }[]
  >();
  for (const row of (data ?? []) as any[]) {
    const arr = byMateri.get(row.materi_id) ?? [];
    arr.push({
      persen: Number(row.persen_benar),
      band: row.band as MasteryBand,
      dibuat: row.dibuat_at,
      bab: row.materi?.bab ?? "",
      mapel: row.materi?.mapel ?? "",
      fase: row.materi?.fase ?? "",
    });
    byMateri.set(row.materi_id, arr);
  }

  const result: MasteryRow[] = [];
  for (const [materiId, snapshots] of byMateri) {
    const latest = snapshots[snapshots.length - 1];
    const prev = snapshots.length >= 2 ? snapshots[snapshots.length - 2] : null;
    let trend: MasteryRow["trend"] = "stuck";
    if (prev && latest.persen > prev.persen) trend = "naik";
    if (prev && latest.persen < prev.persen) trend = "turun";
    result.push({
      materi_id: materiId,
      bab: latest.bab,
      mapel: latest.mapel,
      fase: latest.fase,
      persen_benar: latest.persen,
      band: latest.band,
      trend,
      attempts: snapshots.length,
      terakhir_dikerjakan: latest.dibuat,
    });
  }
  return result;
}
