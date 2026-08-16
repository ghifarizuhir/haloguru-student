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

  it("updates nama via service admin updateUserById", async () => {
    const service = {
      auth: {
        admin: {
          updateUserById: vi.fn().mockResolvedValue({
            data: { user: { user_metadata: { nama: "Budi", avatar_url: null } } },
            error: null,
          }),
        },
      },
    } as any;
    const p = await updateProfile(service, "user-1", { nama: "Budi" });
    expect(p.nama).toBe("Budi");
    expect(service.auth.admin.updateUserById).toHaveBeenCalledWith("user-1", {
      user_metadata: { nama: "Budi", avatar_url: null },
    });
  });
});
