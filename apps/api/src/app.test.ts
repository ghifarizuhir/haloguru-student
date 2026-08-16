import { describe, expect, it } from "vitest";
import { app } from "./app.js";

describe("api skeleton", () => {
  it("responds 404 on unknown route", async () => {
    const res = await app.request("/api/nope", {
      headers: { Authorization: "Bearer fake" },
    });
    expect(res.status).toBe(404);
  });

  it("responds 401 on protected route without token", async () => {
    const res = await app.request("/api/materi");
    expect(res.status).toBe(401);
  });

  it("health endpoint works", async () => {
    const res = await app.request("/health");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });
});
