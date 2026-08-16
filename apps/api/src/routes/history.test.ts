import { describe, expect, it, vi } from "vitest";
import { Hono } from "hono";
import type { AppEnv } from "../app.js";
import { createAuthMiddleware } from "../middleware/auth.js";
import { errorMiddleware, errorHandler } from "../middleware/error.js";
import { historyRoute } from "./history.js";

vi.mock("../domains/history.js", () => ({
  listHistory: vi.fn(),
}));

vi.mock("../infrastructure/supabase.js", () => ({
  createScopedClient: vi.fn(() => ({ mark: "scoped", auth: { setSession: vi.fn().mockResolvedValue({ error: null }) } })),
}));

import { listHistory } from "../domains/history.js";

function testApp() {
  const t = new Hono<AppEnv>();
  t.onError(errorHandler);
  t.use("*", errorMiddleware);
  t.use(
    "*",
    createAuthMiddleware({ verifyUser: async () => ({ id: "user-1" }) }),
  );
  t.route("/api/history", historyRoute);
  return t;
}

const ENV = {
  SUPABASE_URL: "https://x.supabase.co",
  SUPABASE_ANON_KEY: "a",
  SUPABASE_SERVICE_ROLE_KEY: "s",
  GEMINI_API_KEY: "g",
};

describe("history router", () => {
  it("returns history list", async () => {
    (listHistory as any).mockResolvedValue([
      { id: "t1", bab: "Fluida", mapel: "Fisika", skor: 8, max_skor: 10 },
    ]);
    const res = await testApp().request(
      "/api/history",
      {
        headers: { Authorization: "Bearer x" },
      },
      ENV,
    );
    expect(res.status).toBe(200);
    const body: any = await res.json();
    expect(body.data[0].bab).toBe("Fluida");
    expect(listHistory).toHaveBeenCalledWith(expect.anything(), "user-1");
  });

  it("maps unknown error to 500", async () => {
    (listHistory as any).mockRejectedValue(new Error("db exploded"));
    const res = await testApp().request(
      "/api/history",
      {
        headers: { Authorization: "Bearer x" },
      },
      ENV,
    );
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "Terjadi kesalahan." });
  });
});
