import { describe, expect, it, vi } from "vitest";
import { Hono } from "hono";
import type { AppEnv } from "../app.js";
import { createAuthMiddleware } from "../middleware/auth.js";
import { errorMiddleware, errorHandler } from "../middleware/error.js";
import { asesmenRoute } from "./asesmen.js";
import { masteryRoute } from "./mastery.js";

vi.mock("../domains/asesmen.js", () => ({
  serveAsesmen: vi.fn(),
  submitAsesmen: vi.fn(),
}));
vi.mock("../domains/mastery.js", () => ({
  listMastery: vi.fn(),
}));

vi.mock("../infrastructure/supabase.js", () => ({
  createScopedClient: vi.fn(() => ({ mark: "scoped", auth: { setSession: vi.fn().mockResolvedValue({ error: null }) } })),
}));

import { serveAsesmen, submitAsesmen } from "../domains/asesmen.js";
import { listMastery } from "../domains/mastery.js";

function testApp() {
  const t = new Hono<AppEnv>();
  t.onError(errorHandler);
  t.use("*", errorMiddleware);
  t.use("*", createAuthMiddleware({ verifyUser: async () => ({ id: "user-1" }) }));
  t.use("*", async (c, next) => {
    c.set("service", { from: vi.fn() } as any);
    await next();
  });
  t.route("/api/asesmen", asesmenRoute);
  t.route("/api/mastery", masteryRoute);
  return t;
}

describe("asesmen router", () => {
  it("serves questions", async () => {
    (serveAsesmen as any).mockResolvedValue({
      topik: "Fluida",
      questions: [{ question_number: 1, question_text: "P=?" }],
    });
    const res = await testApp().request("/api/asesmen/m1", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(200);
    const body: any = await res.json();
    expect(body.questions[0].question_number).toBe(1);
    expect(serveAsesmen).toHaveBeenCalledWith(expect.anything(), "m1", "user-1");
  });

  it("maps AppError 409 to {error} body", async () => {
    const { AppError } = await import("../infrastructure/errors.js");
    (serveAsesmen as any).mockRejectedValue(new AppError(409, "Asesmen sudah dikerjakan."));
    const res = await testApp().request("/api/asesmen/m1", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(409);
    expect(await res.json()).toEqual({ error: "Asesmen sudah dikerjakan." });
  });

  it("submits answers and returns score", async () => {
    (submitAsesmen as any).mockResolvedValue({ submission_id: "t-1", score: 5, max_score: 10 });
    const res = await testApp().request("/api/asesmen/m1/submit", {
      method: "POST",
      headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
      body: JSON.stringify({ answers: { "1": "A" } }),
    });
    expect(res.status).toBe(200);
    expect((await res.json() as any).score).toBe(5);
    expect(submitAsesmen).toHaveBeenCalledWith(expect.anything(), "user-1", "m1", { "1": "A" });
  });

  it("rejects submit without answers", async () => {
    const res = await testApp().request("/api/asesmen/m1/submit", {
      method: "POST",
      headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "Jawaban tidak valid." });
  });

  it("rejects malformed JSON with 400", async () => {
    const res = await testApp().request("/api/asesmen/m1/submit", {
      method: "POST",
      headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
      body: "{not-json",
    });
    expect(res.status).toBe(400);
  });

  it("maps unknown Error to generic 500", async () => {
    (serveAsesmen as any).mockRejectedValue(new Error("db exploded"));
    const res = await testApp().request("/api/asesmen/m1", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "Terjadi kesalahan." });
  });
});

describe("mastery router", () => {
  it("returns mastery list", async () => {
    (listMastery as any).mockResolvedValue([
      { materi_id: "m1", persen_benar: 90, band: "kuat", trend: "naik" },
    ]);
    const res = await testApp().request("/api/mastery", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(200);
    expect((await res.json() as any).data[0].band).toBe("kuat");
  });
});
