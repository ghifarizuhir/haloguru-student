import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { AppError } from "../infrastructure/errors.js";
import { materiSchema, bahanAjarSchema } from "@haloguru-student/contracts";

export interface MateriListQuery {
  mapel?: string;
  fase?: string;
}

export type Materi = z.infer<typeof materiSchema>;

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
  materi: Materi;
  bahan: BahanSummary[];
}

const MATERI_SUMMARY = "id, slug, mapel, fase, bab, urutan";
const BAHAN_SUMMARY = "id, judul, urutan";

export function toMateriSummary(r: any): MateriSummary {
  return {
    id: r.id,
    slug: r.slug,
    mapel: r.mapel,
    fase: r.fase,
    bab: r.bab,
    urutan: r.urutan,
  };
}

export function toBahanSummary(b: any): BahanSummary {
  return { id: b.id, judul: b.judul, urutan: b.urutan };
}

export async function listMateri(
  client: SupabaseClient,
  q: MateriListQuery = {},
): Promise<MateriSummary[]> {
  let builder = client.from("materi").select(MATERI_SUMMARY);
  if (q.mapel) builder = builder.eq("mapel", q.mapel);
  if (q.fase) builder = builder.eq("fase", q.fase);
  builder = builder.order("mapel").order("urutan");
  const { data, error } = await builder;
  if (error) throw new Error(error.message);
  return (data ?? []).map(toMateriSummary);
}

export async function getMateriDetail(
  client: SupabaseClient,
  id: string,
): Promise<MateriDetail> {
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
  return { materi, bahan: (bahan ?? []).map(toBahanSummary) };
}

export async function listBahanAjar(
  client: SupabaseClient,
  materiId: string,
): Promise<BahanSummary[]> {
  const { data, error } = await client
    .from("bahan_ajar")
    .select(BAHAN_SUMMARY)
    .eq("materi_id", materiId)
    .order("urutan");
  if (error) throw new Error(error.message);
  return (data ?? []).map(toBahanSummary);
}

export type BahanAjar = z.infer<typeof bahanAjarSchema>;

export async function getBahanAjar(
  client: SupabaseClient,
  id: string,
): Promise<BahanAjar> {
  const { data, error } = await client
    .from("bahan_ajar")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw new AppError(404, "Bahan ajar tidak ditemukan.");
  return bahanAjarSchema.parse(data);
}
