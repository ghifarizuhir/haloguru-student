import type { ErrorHandler } from "hono";
import type { Context } from "hono";
import { createMiddleware } from "hono/factory";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import { AppError } from "../infrastructure/errors.js";

const toErrorResponse = (err: unknown, c: Context) => {
  if (err instanceof AppError) {
    return c.json({ error: err.message }, err.status as ContentfulStatusCode);
  }
  console.error(err);
  return c.json({ error: "Terjadi kesalahan." }, 500);
};

export const errorMiddleware = createMiddleware(async (c, next) => {
  try {
    await next();
  } catch (e) {
    return toErrorResponse(e, c);
  }
});

export const errorHandler: ErrorHandler = (err, c) => toErrorResponse(err, c);
