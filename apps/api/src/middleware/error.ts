import { createMiddleware } from "hono/factory";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import { AppError } from "../infrastructure/errors.js";

export const errorMiddleware = createMiddleware(async (c, next) => {
  try {
    await next();
  } catch (e) {
    if (e instanceof AppError) {
      return c.json({ error: e.message }, e.status as ContentfulStatusCode);
    }
    console.error(e);
    return c.json({ error: "Terjadi kesalahan." }, 500);
  }
});
