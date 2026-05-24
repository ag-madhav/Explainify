import { buildPrompt } from "@/lib/prompts";
import type { ExplainMode } from "@/types/explain";

// Stable model for v1beta generateContent (gemini-1.5-flash is not available on this API).
const GEMINI_MODEL = "gemini-2.5-flash";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

interface GeminiApiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: {
    message?: string;
  };
}

export async function generateExplanation(
  text: string,
  mode: ExplainMode
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }

  const prompt = buildPrompt(text, mode);

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    }),
  });

  const data = (await response.json()) as GeminiApiResponse;

  if (!response.ok) {
    const message = data.error?.message ?? "Gemini API request failed";
    throw new Error(message);
  }

  const explanation = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

  if (!explanation) {
    throw new Error("Gemini returned an empty response");
  }

  return explanation;
}
