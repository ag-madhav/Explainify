export type ExplainMode =
  | "explain-like-im-15"
  | "beginner"
  | "technical"
  | "bullet-summary";

export interface ExplainModeOption {
  value: ExplainMode;
  label: string;
  description: string;
}
