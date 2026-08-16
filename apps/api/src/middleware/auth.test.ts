import { describe, expect, it, vi } from "vitest";
import { createAuthMiddleware } from "./auth.js";

vi.mock("../infrastructure/supabase.js", () => ({
  createScopedClient: vi.fn(() => ({ mark: "scoped", auth: { setSession: vi.fn().mockResolvedValue({ error: null }) } })),
}));

function makeEnv() {
  return {
    SUPABASE_URL: "https://fake.supabase.co",
    SUPABASE_ANON_KEY: "anon-key",
    SUPABASE_SERVICE_ROLE_KEY: "svc-key",
    GEMINI_API_KEY: "gemini-key",
  };
}

describe("auth middleware", () => {
  it("rejects missing Authorization header", async () => {
    const auth = createAuthMiddleware({ verifyUser: async () => null });
    const next = vi.fn();
    const c: any = {
      req: { header: () => undefined },
      env: makeEnv(),
      json: (body: unknown, status: number) => ({ status, body }),
      set: vi.fn(),
    };
    const res: any = await auth(c, next);
    expect(res.status).toBe(401);
    expect((res as any).body).toEqual({ error: "Tidak terautentikasi." });
    expect(next).not.toHaveBeenCalled();
  });

  it("rejects malformed bearer token", async () => {
    const auth = createAuthMiddleware({ verifyUser: async () => null });
    const next = vi.fn();
    const c: any = {
      req: { header: () => "Basic abc" },
      env: makeEnv(),
      json: (body: unknown, status: number) => ({ status, body }),
      set: vi.fn(),
    };
    const res: any = await auth(c, next);
    expect(res.status).toBe(401);
  });

  it("rejects when token verification fails", async () => {
    const auth = createAuthMiddleware({ verifyUser: async () => null });
    const next = vi.fn();
    const c: any = {
      req: { header: () => "Bearer bad-token" },
      env: makeEnv(),
      json: (body: unknown, status: number) => ({ status, body }),
      set: vi.fn(),
    };
    const res: any = await auth(c, next);
    expect(res.status).toBe(401);
  });

  it("sets userId + supabase on success and calls next", async () => {
    const auth = createAuthMiddleware({
      verifyUser: async () => ({ id: "user-123" }),
    });
    const next = vi.fn();
    const c: any = {
      req: { header: () => "Bearer good-token" },
      env: makeEnv(),
      json: (body: unknown, status: number) => ({ status, body }),
      set: vi.fn(),
    };
    const res = await auth(c, next);
    expect(res).toBeUndefined();
    expect(c.set).toHaveBeenCalledWith("userId", "user-123");
    expect(c.set).toHaveBeenCalledWith("supabase", expect.anything());
    expect(next).toHaveBeenCalledTimes(1);
  });
});
