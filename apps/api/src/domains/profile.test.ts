import { describe, expect, it, vi } from "vitest";
import { getProfile, updateProfile } from "./profile.js";

describe("profile domain", () => {
  it("reads nama from user metadata", async () => {
    const client = {
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: { user_metadata: { nama: "Dina" } } },
          error: null,
        }),
      },
    } as any;
    const p = await getProfile(client);
    expect(p.nama).toBe("Dina");
  });

  it("falls back to empty nama", async () => {
    const client = {
      auth: {
        getUser: vi.fn().mockResolvedValue({ data: { user: { user_metadata: {} } }, error: null }),
      },
    } as any;
    const p = await getProfile(client);
    expect(p.nama).toBe("");
  });

  it("updates nama via updateUser", async () => {
    const client = {
      auth: {
        updateUser: vi.fn().mockResolvedValue({ data: { user: { user_metadata: { nama: "Budi" } } }, error: null }),
      },
    } as any;
    const p = await updateProfile(client, { nama: "Budi" });
    expect(p.nama).toBe("Budi");
    expect(client.auth.updateUser).toHaveBeenCalledWith({
      data: { nama: "Budi", avatar_url: null },
    });
  });
});
