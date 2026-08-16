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
