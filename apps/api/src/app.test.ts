import { Hono } from "hono";
import { describe, expect, it, vi } from "vitest";
import { app } from "./app.js";
import { AppError } from "./infrastructure/errors.js";
import { errorHandler } from "./middleware/error.js";

vi.mock("./infrastructure/supabase.js", () => ({
  createScopedClient: vi.fn(() => ({
    auth: {
      getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
    },
  })),
}));

describe("api skeleton", () => {
  it("responds 401 on unknown protected route with invalid token", async () => {
    const res = await app.request("/api/nope", {
      headers: { Authorization: "Bearer fake" },
    });
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: "Tidak terautentikasi." });
  });

  it("responds 401 on protected route without token", async () => {
    const res = await app.request("/api/materi");
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: "Tidak terautentikasi." });
  });

  it("health endpoint works", async () => {
    const res = await app.request("/health");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });
});

describe("error handler", () => {
  it("converts AppError to {error} json", async () => {
    const t = new Hono();
    t.onError(errorHandler);
    t.get("/boom", () => {
      throw new AppError(404, "Tidak ditemukan.");
    });
    const res = await t.request("/boom");
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "Tidak ditemukan." });
  });
});
