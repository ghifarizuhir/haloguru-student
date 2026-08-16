import { Hono } from "hono";
import type { AppEnv } from "../app.js";
import { listMastery } from "../domains/mastery.js";

export const masteryRoute = new Hono<AppEnv>();

masteryRoute.get("/", async (c) => {
  const rows = await listMastery(c.var.supabase, c.var.userId);
  return c.json({ data: rows });
});
