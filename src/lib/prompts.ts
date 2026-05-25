import type { ExplainMode } from "@/types/explain";

const MODE_INSTRUCTIONS: Record<ExplainMode, string> = {
  "explain-like-im-15":
    "Explain the following in simple language, as if talking to a 15-year-old. Use short sentences, everyday examples, and avoid jargon.",
  beginner:
    "Explain the following for a complete beginner. Define key terms, add helpful context, and keep a friendly, encouraging tone.",
  technical:
    "Explain the following with technical accuracy. Use proper terminology, include relevant details, and be precise.",
  "bullet-summary":
    "Summarize the following as a concise bullet-point list. Each bullet should be one clear takeaway.",
};

export function buildPrompt(userText: string, mode: ExplainMode): string {
  const instruction = MODE_INSTRUCTIONS[mode];

  return `${instruction}

User input:
"""
${userText}
"""

Provide only the explanation in Markdown format (use paragraphs, bullet lists, or headings when helpful). Do not repeat the instructions or the user input.`;
}
