import type { ExplainModeOption } from "@/types/explain";

export const EXPLAIN_MODES: ExplainModeOption[] = [
  {
    value: "explain-like-im-15",
    label: "Explain Like I'm 15",
    description: "Simple, clear explanations — no jargon.",
    icon: "sparkles",
  },
  {
    value: "beginner",
    label: "Beginner Mode",
    description: "Gentle intro with helpful context.",
    icon: "book",
  },
  {
    value: "technical",
    label: "Technical Mode",
    description: "Precise terms for deeper understanding.",
    icon: "code",
  },
  {
    value: "bullet-summary",
    label: "Bullet Summary",
    description: "Quick, scannable key points.",
    icon: "list",
  },
];
