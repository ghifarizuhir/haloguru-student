import { describe, expect, it, vi } from "vitest";
import { createGeminiProvider } from "./ai.js";

describe("createGeminiProvider", () => {
  it("returns a reply and token count from a successful call", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: "Halo, ayo belajar!" }] } }],
        usageMetadata: { totalTokenCount: 42 },
      }),
    });
    const provider = createGeminiProvider("k", "gemini-x", fetchMock as any);
    const out = await provider.chat({ system: "Sobat", prompt: "Halo" });
    expect(out.reply).toBe("Halo, ayo belajar!");
    expect(out.tokens).toBe(42);
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toContain("gemini-x");
    expect(String(url)).toContain("key=k");
    expect(JSON.parse(init.body).systemInstruction.parts[0].text).toBe("Sobat");
  });

  it("retries once on 500 then succeeds", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 500, json: async () => ({}) })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          candidates: [{ content: { parts: [{ text: "ok" }] } }],
          usageMetadata: { totalTokenCount: 5 },
        }),
      });
    const provider = createGeminiProvider("k", "gemini-x", fetchMock as any, {
      retries: 1,
      backoffMs: 1,
    });
    const out = await provider.chat({ system: "s", prompt: "p" });
    expect(out.reply).toBe("ok");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("throws after retries exhausted", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({}),
    });
    const provider = createGeminiProvider("k", "gemini-x", fetchMock as any, {
      retries: 1,
      backoffMs: 1,
    });
    await expect(provider.chat({ system: "s", prompt: "p" })).rejects.toThrow();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("does not retry on 400 (permanent failure)", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({}),
    });
    const provider = createGeminiProvider("k", "gemini-x", fetchMock as any, {
      retries: 2,
      backoffMs: 1,
    });
    await expect(provider.chat({ system: "s", prompt: "p" })).rejects.toThrow("AI request failed (400)");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("throws on empty reply", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: "   " }] } }],
        usageMetadata: { totalTokenCount: 5 },
      }),
    });
    const provider = createGeminiProvider("k", "gemini-x", fetchMock as any);
    await expect(provider.chat({ system: "s", prompt: "p" })).rejects.toThrow("AI mengembalikan jawaban kosong.");
  });
});
