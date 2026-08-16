import { beforeEach, describe, expect, it, vi } from "vitest";
import { Hono } from "hono";
import type { AppEnv } from "../app.js";
import { createAuthMiddleware } from "../middleware/auth.js";
import { errorMiddleware, errorHandler } from "../middleware/error.js";
import { coachRoute } from "./coach.js";

vi.mock("../domains/coach.js", () => ({
  buildCoachContext: vi.fn().mockResolvedValue({ label: "Bahan X", content: "Konten" }),
  coachReply: vi.fn().mockResolvedValue({ reply: "Halo!", tokens: 10 }),
}));

vi.mock("../infrastructure/ai.js", () => ({
  createGeminiProvider: vi.fn().mockReturnValue({ chat: vi.fn() }),
}));

vi.mock("../infrastructure/supabase.js", () => ({
  createScopedClient: vi.fn(() => dbChain()),
}));

const { dbChain } = vi.hoisted(() => ({
  dbChain: () => ({
    from: vi.fn().mockReturnThis(),
    insert: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    single: vi.fn().mockResolvedValue({ data: { id: "pc-1" }, error: null }),
    update: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
  }),
}));

const TEST_ENV = {
  SUPABASE_URL: "x",
  SUPABASE_ANON_KEY: "x",
  SUPABASE_SERVICE_ROLE_KEY: "x",
  GEMINI_API_KEY: "k",
  GEMINI_MODEL: "gemini-2.5-flash",
};

import { buildCoachContext, coachReply } from "../domains/coach.js";

function testApp() {
  const t = new Hono<AppEnv>();
  t.onError(errorHandler);
  t.use("*", errorMiddleware);
  t.use("*", createAuthMiddleware({ verifyUser: async () => ({ id: "user-1" }) }));
  t.use("*", async (c, next) => {
    c.set("service", dbChain() as any);
    await next();
  });
  t.route("/api/coach", coachRoute);
  return t;
}

describe("coach router", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rejects empty message", async () => {
    const res = await testApp().request(
      "/api/coach",
      {
        method: "POST",
        headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
        body: JSON.stringify({ pertanyaan: "" }),
      },
      TEST_ENV,
    );
    expect(res.status).toBe(400);
  });

  it("returns reply for a valid message with bahan context", async () => {
    const res = await testApp().request(
      "/api/coach",
      {
        method: "POST",
        headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
        body: JSON.stringify({ pertanyaan: "Apa itu foton?", bahan_ajar_id: "b1" }),
      },
      TEST_ENV,
    );
    expect(res.status).toBe(200);
    const body: any = await res.json();
    expect(body.reply).toBe("Halo!");
    expect(buildCoachContext).toHaveBeenCalledWith(expect.anything(), "b1");
  });

  it("returns reply without bahan context", async () => {
    const res = await testApp().request(
      "/api/coach",
      {
        method: "POST",
        headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
        body: JSON.stringify({ pertanyaan: "Halo" }),
      },
      TEST_ENV,
    );
    expect(res.status).toBe(200);
    expect(buildCoachContext).not.toHaveBeenCalled();
  });

  it("persists a new conversation via service insert", async () => {
    const res = await testApp().request(
      "/api/coach",
      {
        method: "POST",
        headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
        body: JSON.stringify({ pertanyaan: "Halo" }),
      },
      TEST_ENV,
    );
    const body: any = await res.json();
    expect(body.percakapan_id).toBe("pc-1");
  });

  it("lists conversations", async () => {
    const res = await testApp().request("/api/coach/percakapan", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(200);
  });

  it("updates an existing conversation via service update", async () => {
    const res = await testApp().request(
      "/api/coach",
      {
        method: "POST",
        headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
        body: JSON.stringify({ pertanyaan: "Halo lagi", percakapan_id: "pc-9" }),
      },
      TEST_ENV,
    );
    expect(res.status).toBe(200);
    const body: any = await res.json();
    expect(body.percakapan_id).toBe("pc-9");
    expect(coachReply).toHaveBeenCalledWith(expect.anything(), {
      pertanyaan: "Halo lagi",
      konteks: { label: "", content: "" },
    });
  });
});
