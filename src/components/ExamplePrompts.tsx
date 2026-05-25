import { EXAMPLE_PROMPTS } from "@/constants/examplePrompts";

interface ExamplePromptsProps {
  onSelect: (prompt: string) => void;
  disabled?: boolean;
}

export function ExamplePrompts({ onSelect, disabled = false }: ExamplePromptsProps) {
  return (
    <div className="w-full">
      <p className="mb-2.5 text-xs font-medium text-muted">Try an example</p>
      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(prompt)}
            className="rounded-full border border-surface-border bg-elevated px-3.5 py-1.5 text-xs text-muted transition-all duration-200 hover:border-indigo-500/40 hover:bg-accent-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:py-2 sm:text-sm"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
