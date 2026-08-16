import { describe, expect, it, vi, beforeEach } from "vitest";
import { apiFetch } from "./apiFetch";

vi.mock("./supabase", () => ({
  supabase: {
    auth: {
      getSession: vi.fn().mockResolvedValue({
        data: { session: { access_token: "jwt-abc" } },
      }),
      signOut: vi.fn().mockResolvedValue({ error: null }),
    },
  },
}));

describe("apiFetch", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, status: 200 }));
  });

  it("adds Bearer token from session", async () => {
    await apiFetch("/api/materi");
    const [url, init] = (fetch as any).mock.calls[0];
    expect(url).toBe("/api/materi");
    expect(init.headers.get("Authorization")).toBe("Bearer jwt-abc");
  });

  it("calls signOut on 401", async () => {
    const { supabase } = await import("./supabase");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 401 }));
    await apiFetch("/api/x");
    expect(supabase.auth.signOut).toHaveBeenCalled();
  });

  it("passes through non-401 responses", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 404, json: async () => ({ error: "x" }) }));
    const res = await apiFetch("/api/nope");
    expect(res.status).toBe(404);
  });
});
