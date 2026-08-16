import { describe, expect, it, vi } from "vitest";
import { Hono } from "hono";
import type { AppEnv } from "../app.js";
import { createAuthMiddleware } from "../middleware/auth.js";
import { errorMiddleware, errorHandler } from "../middleware/error.js";
import { profileRoute } from "./profile.js";

vi.mock("../domains/profile.js", () => ({
  getProfile: vi.fn(),
  updateProfile: vi.fn(),
}));

vi.mock("../infrastructure/supabase.js", () => ({
  createScopedClient: vi.fn(() => ({ mark: "scoped", auth: { setSession: vi.fn().mockResolvedValue({ error: null }) } })),
}));

import { getProfile, updateProfile } from "../domains/profile.js";

function testApp() {
  const t = new Hono<AppEnv>();
  t.onError(errorHandler);
  t.use("*", errorMiddleware);
  t.use(
    "*",
    createAuthMiddleware({ verifyUser: async () => ({ id: "user-1" }) }),
  );
  t.use("*", async (c, next) => {
    c.set("service", { mark: "service" } as any);
    await next();
  });
  t.route("/api/profile", profileRoute);
  return t;
}

const ENV = {
  SUPABASE_URL: "https://x.supabase.co",
  SUPABASE_ANON_KEY: "a",
  SUPABASE_SERVICE_ROLE_KEY: "s",
  GEMINI_API_KEY: "g",
};

describe("profile router", () => {
  it("returns profile", async () => {
    (getProfile as any).mockResolvedValue({ nama: "Dina", avatar_url: null });
    const res = await testApp().request(
      "/api/profile",
      {
        headers: { Authorization: "Bearer x" },
      },
      ENV,
    );
    expect(res.status).toBe(200);
    expect(((await res.json()) as any).nama).toBe("Dina");
  });

  it("updates profile", async () => {
    (updateProfile as any).mockResolvedValue({
      nama: "Budi",
      avatar_url: null,
    });
    const res = await testApp().request(
      "/api/profile",
      {
        method: "PUT",
        headers: {
          Authorization: "Bearer x",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nama: "Budi" }),
      },
      ENV,
    );
    expect(res.status).toBe(200);
    expect(updateProfile).toHaveBeenCalledWith(expect.anything(), "user-1", {
      nama: "Budi",
    });
  });

  it("rejects empty nama with 400", async () => {
    const res = await testApp().request(
      "/api/profile",
      {
        method: "PUT",
        headers: {
          Authorization: "Bearer x",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nama: "" }),
      },
      ENV,
    );
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "Profil tidak valid." });
  });

  it("rejects malformed JSON with 400", async () => {
    const res = await testApp().request(
      "/api/profile",
      {
        method: "PUT",
        headers: {
          Authorization: "Bearer x",
          "Content-Type": "application/json",
        },
        body: "{bad",
      },
      ENV,
    );
    expect(res.status).toBe(400);
  });
});
