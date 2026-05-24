interface TextAreaInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function TextAreaInput({
  value,
  onChange,
  placeholder = "Paste text, a concept, or ask a question…",
  disabled = false,
}: TextAreaInputProps) {
  return (
    <div className="w-full">
      <label htmlFor="explain-input" className="sr-only">
        Text to explain
      </label>
      <textarea
        id="explain-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={8}
        disabled={disabled}
        className="w-full resize-none rounded-2xl border border-zinc-800 bg-zinc-900/80 px-5 py-4 text-base leading-relaxed text-zinc-100 placeholder:text-zinc-500 shadow-inner transition-colors focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-[220px] sm:text-lg"
      />
    </div>
  );
}
