interface ExplanationResultProps {
  explanation: string;
}

export function ExplanationResult({ explanation }: ExplanationResultProps) {
  const blocks = explanation.trim().split(/\n\n+/);

  return (
    <article
      className="mt-6 rounded-2xl border border-violet-500/20 bg-gradient-to-b from-zinc-900/80 to-zinc-900/40 p-5 sm:p-6"
      aria-live="polite"
    >
      <header className="mb-4 flex items-center gap-2 border-b border-zinc-800 pb-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/20 text-violet-400">
          ✦
        </span>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-violet-400">
          Explanation
        </h2>
      </header>

      <div className="space-y-4 text-base leading-relaxed text-zinc-200 sm:text-lg">
        {blocks.map((block, index) => (
          <ExplanationBlock key={index} block={block} />
        ))}
      </div>
    </article>
  );
}

function ExplanationBlock({ block }: { block: string }) {
  const lines = block.split("\n").filter((line) => line.trim().length > 0);
  const isBulletList = lines.every((line) => /^[\s]*[-*•]\s+/.test(line));

  if (isBulletList && lines.length > 0) {
    return (
      <ul className="list-none space-y-2 pl-0">
        {lines.map((line, index) => (
          <li key={index} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
            <span>{line.replace(/^[\s]*[-*•]\s+/, "")}</span>
          </li>
        ))}
      </ul>
    );
  }

  return <p className="whitespace-pre-wrap">{block}</p>;
}
