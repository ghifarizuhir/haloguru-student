import { Hono } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import type { AppEnv } from "../app.js";
import { AppError } from "../infrastructure/errors.js";
import { serveAsesmen, submitAsesmen } from "../domains/asesmen.js";
import { asesmenSubmitSchema } from "@haloguru-student/contracts";

export const asesmenRoute = new Hono<AppEnv>();

asesmenRoute.get("/:materiId", async (c) => {
  try {
    const out = await serveAsesmen(c.var.service, c.req.param("materiId"), c.var.userId);
    return c.json(out);
  } catch (e) {
    if (e instanceof AppError) return c.json({ error: e.message }, e.status as ContentfulStatusCode);
    return c.json({ error: "Terjadi kesalahan." }, 500);
  }
});

asesmenRoute.post("/:materiId/submit", async (c) => {
  try {
    const body = await c.req.json();
    const parsed = asesmenSubmitSchema.safeParse(body);
    if (!parsed.success) return c.json({ error: "Jawaban tidak valid." }, 400);
    const out = await submitAsesmen(
      c.var.service,
      c.var.userId,
      c.req.param("materiId"),
      parsed.data.answers,
    );
    return c.json(out);
  } catch (e) {
    if (e instanceof AppError) return c.json({ error: e.message }, e.status as ContentfulStatusCode);
    return c.json({ error: "Terjadi kesalahan." }, 500);
  }
});
