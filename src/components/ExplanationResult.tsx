import { CopyButton } from "@/components/CopyButton";
import { MarkdownContent } from "@/components/MarkdownContent";

interface ExplanationResultProps {
  explanation: string;
}

export function ExplanationResult({ explanation }: ExplanationResultProps) {
  return (
    <article
      className="glass-panel animate-slide-up mt-6 rounded-2xl p-5 sm:p-7"
      aria-live="polite"
    >
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-surface-border pb-4">
        <h2 className="text-sm font-semibold tracking-wide text-foreground">
          Explanation
        </h2>
        <CopyButton text={explanation} />
      </header>

      <MarkdownContent content={explanation} />
    </article>
  );
}
