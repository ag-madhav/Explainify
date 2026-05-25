import { EXPLAIN_MODES } from "@/constants/modes";
import { ModeIcon } from "@/components/ModeIcon";
import type { ExplainMode } from "@/types/explain";

interface ModeSelectProps {
  value: ExplainMode;
  onChange: (mode: ExplainMode) => void;
  disabled?: boolean;
}

export function ModeSelect({ value, onChange, disabled = false }: ModeSelectProps) {
  const selectedMode = EXPLAIN_MODES.find((mode) => mode.value === value);

  return (
    <div className="w-full">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
        Explanation mode
      </p>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {EXPLAIN_MODES.map((mode) => {
          const isActive = mode.value === value;

          return (
            <button
              key={mode.value}
              type="button"
              disabled={disabled}
              onClick={() => onChange(mode.value)}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                isActive
                  ? "border-indigo-500/50 bg-indigo-500/15 text-foreground shadow-lg shadow-indigo-500/10"
                  : "border-surface-border bg-elevated text-muted hover:border-indigo-500/30 hover:bg-accent-muted hover:text-foreground"
              } disabled:cursor-not-allowed disabled:opacity-50`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                  isActive
                    ? "bg-indigo-500/25 text-indigo-600 dark:text-indigo-300"
                    : "bg-elevated text-muted"
                }`}
              >
                <ModeIcon name={mode.icon} className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium">{mode.label}</span>
            </button>
          );
        })}
      </div>

      {selectedMode && (
        <p className="mt-3 text-xs text-muted sm:text-sm">
          {selectedMode.description}
        </p>
      )}
    </div>
  );
}
