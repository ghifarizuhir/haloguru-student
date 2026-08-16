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
  bab: string;
  mapel: string;
  fase: string;
  persen_benar: number;
  band: "kuat" | "cukup" | "perlu_didalami";
  trend: "naik" | "turun" | "stuck";
  attempts: number;
}

export interface MasteryRowResponse extends MasteryRow {
  terakhir_dikerjakan?: string;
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
  return apiFetch(`/api/materi${qs ? `?${qs}` : ""}`)
    .then((res) => unwrap<{ data: MateriSummary[] }>(res))
    .then((b) => b.data);
}

export function fetchMateriDetail(id: string): Promise<MateriDetail> {
  return apiFetch(`/api/materi/${id}`).then((res) => unwrap<MateriDetail>(res));
}

export function fetchBahan(id: string): Promise<BahanDetail> {
  return apiFetch(`/api/materi/bahan/${id}`).then((res) => unwrap<BahanDetail>(res));
}

export function fetchMastery(): Promise<MasteryRow[]> {
  return apiFetch("/api/mastery")
    .then((res) => unwrap<{ data: MasteryRow[] }>(res))
    .then((b) => b.data);
}

export function fetchHistory(): Promise<HistoryRow[]> {
  return apiFetch("/api/history")
    .then((res) => unwrap<{ data: HistoryRow[] }>(res))
    .then((b) => b.data);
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
  return apiFetch("/api/coach/percakapan")
    .then((res) => unwrap<{ data: Percakapan[] }>(res))
    .then((b) => b.data);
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
