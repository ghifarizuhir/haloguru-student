import { describe, expect, it, vi } from "vitest";
import { Hono } from "hono";
import type { AppEnv } from "./app.js";
import { app } from "./app.js";
import { createAuthMiddleware } from "./middleware/auth.js";
import { errorMiddleware, errorHandler } from "./middleware/error.js";
import { materiRoute } from "./routes/materi.js";
import { asesmenRoute } from "./routes/asesmen.js";
import { masteryRoute } from "./routes/mastery.js";
import { coachRoute } from "./routes/coach.js";
import { profileRoute } from "./routes/profile.js";
import { historyRoute } from "./routes/history.js";

vi.mock("./infrastructure/supabase.js", () => ({
  createScopedClient: vi.fn(() => ({ mark: "scoped" })),
  createServiceClient: vi.fn(() => ({ mark: "service" })),
}));

function stubApp() {
  const t = new Hono<AppEnv>();
  t.onError(errorHandler);
  t.use("*", errorMiddleware);
  t.use("*", createAuthMiddleware({ verifyUser: async () => null }));
  t.use("*", async (c, next) => {
    c.set("service", { mark: "service" } as any);
    await next();
  });
  t.route("/api/materi", materiRoute);
  t.route("/api/asesmen", asesmenRoute);
  t.route("/api/mastery", masteryRoute);
  t.route("/api/coach", coachRoute);
  t.route("/api/profile", profileRoute);
  t.route("/api/history", historyRoute);
  return t;
}

describe("api surface", () => {
  it("health endpoint works", async () => {
    const res = await app.request("/health");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("all /api routes require auth (no token → 401)", async () => {
    const surface = stubApp();
    const routes = [
      "/api/materi",
      "/api/materi/m1",
      "/api/materi/m1/bahan",
      "/api/materi/bahan/b1",
      "/api/asesmen/m1",
      "/api/asesmen/m1/submit",
      "/api/mastery",
      "/api/coach",
      "/api/coach/percakapan",
      "/api/profile",
      "/api/history",
    ];
    for (const r of routes) {
      const res = await surface.request(r);
      expect(res.status, r).toBe(401);
    }
  });
});
