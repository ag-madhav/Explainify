import type { ExplainMode } from "@/types/explain";

interface ExplainApiSuccess {
  explanation: string;
}

interface ExplainApiError {
  error: string;
}

export async function requestExplanation(
  text: string,
  mode: ExplainMode
): Promise<string> {
  const response = await fetch("/api/explain", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: text.trim(), mode }),
  });

  const data = (await response.json()) as ExplainApiSuccess & ExplainApiError;

  if (!response.ok) {
    throw new Error(data.error ?? "Something went wrong. Please try again.");
  }

  if (!data.explanation) {
    throw new Error("No explanation was returned.");
  }

  return data.explanation;
}
