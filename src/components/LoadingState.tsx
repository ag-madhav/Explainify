export function LoadingState() {
  return (
    <div
      className="glass-panel animate-slide-up mt-6 rounded-2xl p-5 sm:p-6"
      role="status"
      aria-live="polite"
      aria-label="Generating explanation"
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="relative flex h-9 w-9 items-center justify-center">
          <span className="absolute h-9 w-9 animate-ping rounded-full bg-indigo-500/25" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-indigo-500 animate-pulse-soft dark:bg-indigo-400" />
        </div>
        <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300">
          Crafting your explanation…
        </p>
      </div>

      <div className="space-y-3">
        <div className="skeleton-bar h-2.5 w-full overflow-hidden rounded-full">
          <div className="h-full w-1/3 animate-shimmer rounded-full bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent dark:via-indigo-500/50" />
        </div>
        <div className="skeleton-bar h-2.5 w-[90%] rounded-full" />
        <div className="skeleton-bar h-2.5 w-[75%] rounded-full" />
        <div className="skeleton-bar h-2.5 w-[55%] rounded-full" />
      </div>
    </div>
  );
}
