import { createMiddleware } from "hono/factory";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createScopedClient, type SupabaseEnv } from "../infrastructure/supabase.js";

export type UserInfo = { id: string } | null;

export interface AuthDeps {
  /** Verify the JWT and return the user id (or null). Injectable for tests. */
  verifyUser: (env: SupabaseEnv, token: string) => Promise<UserInfo>;
}

export function createAuthMiddleware(deps: AuthDeps) {
  return createMiddleware<{
    Bindings: SupabaseEnv;
    Variables: { userId: string; supabase: SupabaseClient };
  }>(async (c, next) => {
    const auth = c.req.header("Authorization");
    if (!auth?.startsWith("Bearer ")) {
      return c.json({ error: "Tidak terautentikasi." }, 401);
    }
    const token = auth.slice("Bearer ".length).trim();
    if (!token) {
      return c.json({ error: "Tidak terautentikasi." }, 401);
    }
    const user = await deps.verifyUser(c.env, token);
    if (!user) {
      return c.json({ error: "Tidak terautentikasi." }, 401);
    }
    c.set("userId", user.id);
    c.set("supabase", createScopedClient(c.env, token));
    await next();
  });
}

/** Real Supabase JWT verification via getUser(token). */
export async function verifyUserWithSupabase(
  env: SupabaseEnv,
  token: string,
): Promise<UserInfo> {
  const client = createScopedClient(env, token);
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user) return null;
  return { id: data.user.id };
}

/** Default middleware wired to real verification. */
export const authMiddleware = createAuthMiddleware({ verifyUser: verifyUserWithSupabase });
