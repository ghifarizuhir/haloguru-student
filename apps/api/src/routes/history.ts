import { Hono } from "hono";
import type { AppEnv } from "../app.js";
import { listHistory } from "../domains/history.js";

export const historyRoute = new Hono<AppEnv>();

historyRoute.get("/", async (c) => {
  return c.json({ data: await listHistory(c.var.supabase, c.var.userId) });
});
