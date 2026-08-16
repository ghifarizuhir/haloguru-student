import type { SupabaseClient } from "@supabase/supabase-js";
import { profileSchema } from "@haloguru-student/contracts";

const readProfile = (meta: Record<string, unknown>) => ({
  nama: typeof meta.nama === "string" && meta.nama.length > 0 ? meta.nama : "",
  avatar_url: typeof meta.avatar_url === "string" ? meta.avatar_url : null,
});

export async function getProfile(client: SupabaseClient) {
  const { data, error } = await client.auth.getUser();
  if (error) throw new Error(error.message);
  return readProfile(data.user?.user_metadata ?? {});
}

export async function updateProfile(
  client: SupabaseClient,
  input: { nama: string; avatar_url?: string | null },
) {
  const parsed = profileSchema.parse(input);
  const { data, error } = await client.auth.updateUser({
    data: { nama: parsed.nama, avatar_url: parsed.avatar_url ?? null },
  });
  if (error) throw new Error(error.message);
  return readProfile(data.user?.user_metadata ?? {});
}
