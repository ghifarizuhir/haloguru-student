export interface ChatInput {
  system: string;
  prompt: string;
}

export interface ChatOutput {
  reply: string;
  tokens: number;
}

export interface AiProvider {
  chat(input: ChatInput): Promise<ChatOutput>;
}

export interface GeminiOptions {
  retries?: number;
  backoffMs?: number;
}

type FetchLike = (
  url: string,
  init: { method: string; headers: Record<string, string>; body: string },
) => Promise<{
  ok: boolean;
  status: number;
  json: () => Promise<any>;
}>;

/** Direct Gemini REST provider — no SDK (works on Workers). */
export function createGeminiProvider(
  apiKey: string,
  model: string,
  fetchImpl: FetchLike = fetch as unknown as FetchLike,
  opts: GeminiOptions = {},
): AiProvider {
  const { retries = 2, backoffMs = 300 } = opts;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  async function attempt(input: ChatInput, attemptNo: number): Promise<ChatOutput> {
    const res = await fetchImpl(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: input.prompt }] }],
        systemInstruction: { parts: [{ text: input.system }] },
        generationConfig: { temperature: 0.4, maxOutputTokens: 1024 },
      }),
    });
    if (!res.ok) {
      const retryable = res.status >= 500 || res.status === 429;
      if (retryable && attemptNo < retries) {
        await new Promise((r) => setTimeout(r, backoffMs * Math.pow(2, attemptNo)));
        return attempt(input, attemptNo + 1);
      }
      throw new Error(`AI request failed (${res.status})`);
    }
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    if (!text.trim()) {
      throw new Error("AI mengembalikan jawaban kosong.");
    }
    const tokens: number = data?.usageMetadata?.totalTokenCount ?? 0;
    return { reply: text, tokens };
  }

  return {
    chat: (input) => attempt(input, 0),
  };
}
