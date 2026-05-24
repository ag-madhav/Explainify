export function LoadingState() {
  return (
    <div
      className="mt-6 rounded-2xl border border-violet-500/20 bg-zinc-900/60 p-5 sm:p-6"
      role="status"
      aria-live="polite"
      aria-label="Generating explanation"
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="h-2 w-2 animate-pulse rounded-full bg-violet-400" />
        <p className="text-sm font-medium text-violet-400">
          Generating your explanation…
        </p>
      </div>
      <div className="space-y-3">
        <div className="h-3 w-full animate-pulse rounded bg-zinc-800" />
        <div className="h-3 w-11/12 animate-pulse rounded bg-zinc-800" />
        <div className="h-3 w-4/5 animate-pulse rounded bg-zinc-800" />
      </div>
    </div>
  );
}
