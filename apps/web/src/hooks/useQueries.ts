import { keepPreviousData, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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
    placeholderData: keepPreviousData,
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
