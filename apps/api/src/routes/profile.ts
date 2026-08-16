import { Hono } from "hono";
import type { AppEnv } from "../app.js";
import { getProfile, updateProfile } from "../domains/profile.js";
import { profileSchema } from "@haloguru-student/contracts";

export const profileRoute = new Hono<AppEnv>();

profileRoute.get("/", async (c) => {
  return c.json(await getProfile(c.var.supabase));
});

profileRoute.put("/", async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "Profil tidak valid." }, 400);
  }
  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) return c.json({ error: "Profil tidak valid." }, 400);
  return c.json(await updateProfile(c.var.service, c.var.userId, parsed.data));
});
