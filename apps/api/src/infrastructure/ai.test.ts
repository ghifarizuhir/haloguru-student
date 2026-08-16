import { beforeEach, describe, expect, it, vi } from "vitest";
import { createModel } from "./ai.js";

const mocks = vi.hoisted(() => {
  const deepseekModel = { provider: "deepseek" };
  const googleModel = { provider: "google" };
  const openaiModel = { provider: "openai" };
  const anthropicModel = { provider: "anthropic" };
  return {
    deepseekModel,
    googleModel,
    openaiModel,
    anthropicModel,
    createOpenAICompatible: vi.fn((_opts: any) => vi.fn(() => deepseekModel)),
    createGoogleGenerativeAI: vi.fn(() => vi.fn(() => googleModel)),
    createOpenAI: vi.fn(() => vi.fn(() => openaiModel)),
    createAnthropic: vi.fn(() => vi.fn(() => anthropicModel)),
  };
});

vi.mock("@ai-sdk/openai-compatible", () => ({
  createOpenAICompatible: mocks.createOpenAICompatible,
}));
vi.mock("@ai-sdk/google", () => ({
  createGoogleGenerativeAI: mocks.createGoogleGenerativeAI,
}));
vi.mock("@ai-sdk/openai", () => ({
  createOpenAI: mocks.createOpenAI,
}));
vi.mock("@ai-sdk/anthropic", () => ({
  createAnthropic: mocks.createAnthropic,
}));

const baseEnv = {
  SUPABASE_URL: "x",
  SUPABASE_ANON_KEY: "x",
  SUPABASE_SERVICE_ROLE_KEY: "x",
};

describe("createModel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("defaults to deepseek when AI_PROVIDER is unset", () => {
    const model = createModel({ ...baseEnv, DEEPSEEK_API_KEY: "dk" });
    expect(model).toBe(mocks.deepseekModel);
    expect(mocks.createOpenAICompatible).toHaveBeenCalledWith({
      name: "deepseek",
      baseURL: "https://api.deepseek.com",
      apiKey: "dk",
    });
  });

  it("selects deepseek provider with custom model", () => {
    const model = createModel({
      ...baseEnv,
      AI_PROVIDER: "deepseek",
      DEEPSEEK_API_KEY: "dk",
      DEEPSEEK_MODEL: "deepseek-reasoner",
    });
    expect(model).toBe(mocks.deepseekModel);
    const provider = mocks.createOpenAICompatible.mock.calls[0][0];
    expect(provider.apiKey).toBe("dk");
    expect(mocks.createOpenAICompatible.mock.results[0].value).toHaveBeenCalledWith("deepseek-reasoner");
  });

  it("selects gemini provider", () => {
    const model = createModel({ ...baseEnv, AI_PROVIDER: "gemini", GEMINI_API_KEY: "gk" });
    expect(model).toBe(mocks.googleModel);
    expect(mocks.createGoogleGenerativeAI).toHaveBeenCalledWith({ apiKey: "gk" });
    expect(mocks.createGoogleGenerativeAI.mock.results[0].value).toHaveBeenCalledWith("gemini-2.5-flash");
  });

  it("selects openai provider", () => {
    const model = createModel({ ...baseEnv, AI_PROVIDER: "openai", OPENAI_API_KEY: "ok" });
    expect(model).toBe(mocks.openaiModel);
    expect(mocks.createOpenAI).toHaveBeenCalledWith({ apiKey: "ok" });
    expect(mocks.createOpenAI.mock.results[0].value).toHaveBeenCalledWith("gpt-4o-mini");
  });

  it("selects anthropic provider", () => {
    const model = createModel({ ...baseEnv, AI_PROVIDER: "anthropic", ANTHROPIC_API_KEY: "ak" });
    expect(model).toBe(mocks.anthropicModel);
    expect(mocks.createAnthropic).toHaveBeenCalledWith({ apiKey: "ak" });
    expect(mocks.createAnthropic.mock.results[0].value).toHaveBeenCalledWith("claude-3-5-haiku-latest");
  });

  it("throws when the active provider API key is missing", () => {
    expect(() => createModel(baseEnv)).toThrow("DEEPSEEK_API_KEY tidak diatur.");
    expect(() => createModel({ ...baseEnv, AI_PROVIDER: "gemini" })).toThrow("GEMINI_API_KEY tidak diatur.");
  });

  it("throws for unknown provider", () => {
    expect(() => createModel({ ...baseEnv, AI_PROVIDER: "x", DEEPSEEK_API_KEY: "dk" })).toThrow(
      "AI_PROVIDER tidak didukung: x",
    );
  });
});
