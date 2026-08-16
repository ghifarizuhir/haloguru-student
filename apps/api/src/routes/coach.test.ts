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
  createModel: vi.fn().mockReturnValue({ provider: "deepseek" }),
}));

vi.mock("../infrastructure/supabase.js", () => ({
  createScopedClient: vi.fn(() => ({
    ...dbChain(),
    auth: { setSession: vi.fn().mockResolvedValue({ error: null }) },
  })),
}));

const { dbChain, setMaybeSingleData, clearChains, lastChain } = vi.hoisted(() => {
  const chains: any[] = [];
  let maybeSingleData: { pesan: any[]; token_terpakai: number } | null = {
    pesan: [],
    token_terpakai: 40,
  };
  return {
    dbChain: () => {
      const chain = {
        from: vi.fn().mockReturnThis(),
        insert: vi.fn().mockReturnThis(),
        select: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({ data: { id: "pc-1" }, error: null }),
        maybeSingle: vi.fn().mockImplementation(() =>
          Promise.resolve({ data: maybeSingleData, error: null }),
        ),
        update: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        order: vi.fn().mockReturnThis(),
      };
      chains.push(chain);
      return chain;
    },
    setMaybeSingleData: (data: { pesan: any[]; token_terpakai: number } | null) => {
      maybeSingleData = data;
    },
    clearChains: () => {
      chains.length = 0;
    },
    lastChain: () => chains[chains.length - 1],
  };
});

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
    clearChains();
    setMaybeSingleData({ pesan: [], token_terpakai: 40 });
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
      riwayat: [],
    });
  });

  it("returns 404 for foreign conversation", async () => {
    setMaybeSingleData(null);
    const res = await testApp().request(
      "/api/coach",
      {
        method: "POST",
        headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
        body: JSON.stringify({ pertanyaan: "Halo", percakapan_id: "foreign-1" }),
      },
      TEST_ENV,
    );
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "Percakapan tidak ditemukan." });
  });

  it("returns friendly message when AI fails", async () => {
    (coachReply as any).mockRejectedValueOnce(new Error("AI down"));
    const res = await testApp().request(
      "/api/coach",
      {
        method: "POST",
        headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
        body: JSON.stringify({ pertanyaan: "Halo" }),
      },
      TEST_ENV,
    );
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ error: "Sobat belum bisa menjawab. Coba lagi." });
  });

  it("returns 502 when createModel throws (config error)", async () => {
    const { createModel } = await import("../infrastructure/ai.js");
    (createModel as any).mockImplementationOnce(() => {
      throw new Error("DEEPSEEK_API_KEY tidak diatur.");
    });
    const res = await testApp().request(
      "/api/coach",
      {
        method: "POST",
        headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
        body: JSON.stringify({ pertanyaan: "Halo" }),
      },
      TEST_ENV,
    );
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ error: "Sobat belum bisa menjawab. Coba lagi." });
  });

  it("accumulates token_terpakai on update", async () => {
    setMaybeSingleData({ pesan: [], token_terpakai: 40 });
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
    const chain = lastChain();
    expect(chain.maybeSingle).toHaveBeenCalled();
    expect(chain.update).toHaveBeenCalledWith({
      pesan: expect.any(Array),
      token_terpakai: 50,
    });
  });

  it("appends to existing pesan on update", async () => {
    const oldPesan = [
      { peran: "siswa", isi: "Apa itu foton?", waktu: "2026-01-01T00:00:00.000Z" },
      { peran: "sobat", isi: "Foton adalah...", waktu: "2026-01-01T00:00:01.000Z" },
    ];
    setMaybeSingleData({ pesan: oldPesan, token_terpakai: 40 });
    const res = await testApp().request(
      "/api/coach",
      {
        method: "POST",
        headers: { Authorization: "Bearer x", "Content-Type": "application/json" },
        body: JSON.stringify({ pertanyaan: "Lanjut", percakapan_id: "pc-9" }),
      },
      TEST_ENV,
    );
    expect(res.status).toBe(200);
    const chain = lastChain();
    expect(coachReply).toHaveBeenCalledWith(expect.anything(), {
      pertanyaan: "Lanjut",
      konteks: { label: "", content: "" },
      riwayat: [
        { peran: "siswa", isi: "Apa itu foton?" },
        { peran: "sobat", isi: "Foton adalah..." },
      ],
    });
    const [pesanPersisted] = chain.update.mock.calls[0];
    expect(pesanPersisted.pesan).toHaveLength(4);
    expect(pesanPersisted.pesan[0]).toEqual(oldPesan[0]);
    expect(pesanPersisted.pesan[1]).toEqual(oldPesan[1]);
    expect(pesanPersisted.pesan[2]).toMatchObject({ peran: "siswa", isi: "Lanjut" });
    expect(pesanPersisted.pesan[3]).toMatchObject({ peran: "sobat", isi: "Halo!" });
    expect(pesanPersisted.pesan.every((m: any) => "waktu" in m)).toBe(true);
  });

  it("starts a new conversation with a fresh pair", async () => {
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
    const chain = lastChain();
    const [insertRow] = chain.insert.mock.calls[0];
    expect(insertRow.pesan).toHaveLength(2);
    expect(insertRow.pesan[0]).toMatchObject({ peran: "siswa", isi: "Halo" });
    expect(insertRow.pesan[1]).toMatchObject({ peran: "sobat", isi: "Halo!" });
    expect(insertRow.pesan.every((m: any) => "waktu" in m)).toBe(true);
  });
});
