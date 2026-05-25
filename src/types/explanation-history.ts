import type { ExplainMode } from "@/types/explain";

/** Row from public.explanation_history */
export interface ExplanationHistory {
  id: string;
  user_id: string;
  question: string;
  response: string;
  mode: ExplainMode;
  created_at: string;
}

/** Fields required when saving a new explanation */
export interface NewExplanationHistory {
  question: string;
  response: string;
  mode: ExplainMode;
}
