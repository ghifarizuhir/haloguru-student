import { Hono } from "hono";
import type { AppEnv } from "../app.js";
import { serveAsesmen, submitAsesmen } from "../domains/asesmen.js";
import { asesmenSubmitSchema } from "@haloguru-student/contracts";

export const asesmenRoute = new Hono<AppEnv>();

asesmenRoute.get("/:materiId", async (c) => {
  const out = await serveAsesmen(c.var.service, c.req.param("materiId"), c.var.userId);
  return c.json(out);
});

asesmenRoute.post("/:materiId/submit", async (c) => {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "Jawaban tidak valid." }, 400);
  }
  const parsed = asesmenSubmitSchema.safeParse(body);
  if (!parsed.success) return c.json({ error: "Jawaban tidak valid." }, 400);
  const out = await submitAsesmen(
    c.var.service,
    c.var.userId,
    c.req.param("materiId"),
    parsed.data.answers,
  );
  return c.json(out);
});
