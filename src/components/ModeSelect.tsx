import { EXPLAIN_MODES } from "@/constants/modes";
import type { ExplainMode } from "@/types/explain";

interface ModeSelectProps {
  value: ExplainMode;
  onChange: (mode: ExplainMode) => void;
  disabled?: boolean;
}

export function ModeSelect({ value, onChange, disabled = false }: ModeSelectProps) {
  const selectedMode = EXPLAIN_MODES.find((mode) => mode.value === value);

  return (
    <div className="w-full sm:w-auto sm:min-w-[240px]">
      <label
        htmlFor="explain-mode"
        className="mb-2 block text-sm font-medium text-zinc-400"
      >
        Explanation mode
      </label>
      <div className="relative">
        <select
          id="explain-mode"
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value as ExplainMode)}
          className="w-full appearance-none rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-3 pr-10 text-sm font-medium text-zinc-100 transition-colors focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
        >
          {EXPLAIN_MODES.map((mode) => (
            <option key={mode.value} value={mode.value}>
              {mode.label}
            </option>
          ))}
        </select>
        <ChevronIcon />
      </div>
      {selectedMode && (
        <p className="mt-2 text-xs text-zinc-500 sm:text-sm">
          {selectedMode.description}
        </p>
      )}
    </div>
  );
}

function ChevronIcon() {
  return (
    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
      <svg
        className="h-4 w-4 text-zinc-500"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
      </svg>
    </div>
  );
}
