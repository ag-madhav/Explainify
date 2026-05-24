import type { ExplainModeOption } from "@/types/explain";

export const EXPLAIN_MODES: ExplainModeOption[] = [
  {
    value: "explain-like-im-15",
    label: "Explain Like I'm 15",
    description: "Simple, clear explanations — no jargon.",
  },
  {
    value: "beginner",
    label: "Beginner Mode",
    description: "Gentle intro with helpful context.",
  },
  {
    value: "technical",
    label: "Technical Mode",
    description: "Precise terms for deeper understanding.",
  },
  {
    value: "bullet-summary",
    label: "Bullet Summary",
    description: "Quick, scannable key points.",
  },
];
