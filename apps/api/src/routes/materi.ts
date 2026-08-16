import { Hono } from "hono";
import type { AppEnv } from "../app.js";
import { listMateri, getMateriDetail, listBahanAjar, getBahanAjar } from "../domains/materi.js";

export const materiRoute = new Hono<AppEnv>();

materiRoute.get("/", async (c) => {
  const mapel = c.req.query("mapel") || undefined;
  const fase = c.req.query("fase") || undefined;
  const rows = await listMateri(c.var.supabase, { mapel, fase });
  return c.json({ data: rows });
});

materiRoute.get("/bahan/:bahanId", async (c) => {
  const b = await getBahanAjar(c.var.supabase, c.req.param("bahanId"));
  return c.json(b);
});

materiRoute.get("/:id", async (c) => {
  const detail = await getMateriDetail(c.var.supabase, c.req.param("id"));
  return c.json(detail);
});

materiRoute.get("/:id/bahan", async (c) => {
  const list = await listBahanAjar(c.var.supabase, c.req.param("id"));
  return c.json({ data: list });
});
