interface TextAreaInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function TextAreaInput({
  value,
  onChange,
  placeholder = "Paste a topic, paragraph, or question you want explained…",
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
        rows={5}
        disabled={disabled}
        className="w-full resize-none rounded-2xl border border-input-border bg-input px-5 py-4 text-base leading-relaxed text-foreground shadow-inner placeholder:text-muted transition-all duration-200 focus:border-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-[160px] sm:text-lg"
      />
    </div>
  );
}
