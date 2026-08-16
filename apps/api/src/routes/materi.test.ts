import { describe, expect, it, vi } from "vitest";
import { Hono } from "hono";
import type { AppEnv } from "../app.js";
import { createAuthMiddleware } from "../middleware/auth.js";
import { errorMiddleware, errorHandler } from "../middleware/error.js";
import { AppError } from "../infrastructure/errors.js";
import { getMateriDetail } from "../domains/materi.js";
import { materiRoute } from "./materi.js";

vi.mock("../domains/materi.js", () => ({
  listMateri: vi.fn().mockResolvedValue([
    { id: "m1", slug: "x", mapel: "Fisika", fase: "Fase F", bab: "B", urutan: 1 },
  ]),
  getMateriDetail: vi.fn().mockResolvedValue({ materi: { id: "m1" }, bahan: [] }),
  listBahanAjar: vi.fn().mockResolvedValue([]),
  getBahanAjar: vi.fn().mockResolvedValue({ id: "b1", judul: "X", isi: "# X" }),
}));

vi.mock("../infrastructure/supabase.js", () => ({
  createScopedClient: vi.fn(() => ({ mark: "scoped", auth: { setSession: vi.fn().mockResolvedValue({ error: null }) } })),
}));

function testApp() {
  const t = new Hono<AppEnv>();
  t.onError(errorHandler);
  t.use("*", errorMiddleware);
  t.use("*", createAuthMiddleware({ verifyUser: async () => ({ id: "user-1" }) }));
  t.route("/api/materi", materiRoute);
  return t;
}

describe("materi router", () => {
  it("returns materi list", async () => {
    const res = await testApp().request("/api/materi", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(200);
    const body: any = await res.json();
    expect(body.data[0].slug).toBe("x");
  });

  it("returns materi detail", async () => {
    const res = await testApp().request("/api/materi/m1", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(200);
    expect((await res.json()) as any).toEqual({ materi: { id: "m1" }, bahan: [] });
  });

  it("returns bahan detail via /bahan/:id route", async () => {
    const res = await testApp().request("/api/materi/bahan/b1", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(200);
    expect((await res.json()) as any).toEqual({ id: "b1", judul: "X", isi: "# X" });
  });

  it("returns bahan list via /:id/bahan route", async () => {
    const res = await testApp().request("/api/materi/m1/bahan", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(200);
  });

  it("maps AppError 404 to {error} body", async () => {
    (getMateriDetail as any).mockRejectedValue(new AppError(404, "Materi tidak ditemukan."));
    const res = await testApp().request("/api/materi/nope", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "Materi tidak ditemukan." });
  });

  it("maps unknown Error to generic 500", async () => {
    (getMateriDetail as any).mockRejectedValue(new Error("db exploded"));
    const res = await testApp().request("/api/materi/m1", {
      headers: { Authorization: "Bearer x" },
    });
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "Terjadi kesalahan." });
  });
});
