export type ExplainMode =
  | "explain-like-im-15"
  | "beginner"
  | "technical"
  | "bullet-summary";

export type ModeIconName = "sparkles" | "book" | "code" | "list";

export interface ExplainModeOption {
  value: ExplainMode;
  label: string;
  description: string;
  icon: ModeIconName;
}
