import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";
import type { LanguageModel } from "ai";
import type { SupabaseEnv } from "./supabase.js";

/** Memilih LanguageModel AI SDK berdasarkan AI_PROVIDER (default: deepseek). */
export function createModel(env: SupabaseEnv): LanguageModel {
  const provider = env.AI_PROVIDER ?? "deepseek";
  switch (provider) {
    case "deepseek":
      if (!env.DEEPSEEK_API_KEY) throw new Error("DEEPSEEK_API_KEY tidak diatur.");
      return createOpenAICompatible({
        name: "deepseek",
        baseURL: "https://api.deepseek.com",
        apiKey: env.DEEPSEEK_API_KEY,
      })(env.DEEPSEEK_MODEL ?? "deepseek-chat");
    case "gemini":
      if (!env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY tidak diatur.");
      return createGoogleGenerativeAI({ apiKey: env.GEMINI_API_KEY })(
        env.GEMINI_MODEL ?? "gemini-2.5-flash",
      );
    case "openai":
      if (!env.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY tidak diatur.");
      return createOpenAI({ apiKey: env.OPENAI_API_KEY })(
        env.OPENAI_MODEL ?? "gpt-4o-mini",
      );
    case "anthropic":
      if (!env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY tidak diatur.");
      return createAnthropic({ apiKey: env.ANTHROPIC_API_KEY })(
        env.ANTHROPIC_MODEL ?? "claude-3-5-haiku-latest",
      );
    default:
      throw new Error(`AI_PROVIDER tidak didukung: ${provider}`);
  }
}
