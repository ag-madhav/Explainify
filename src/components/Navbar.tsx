import { NavbarActions } from "@/components/NavbarActions";

export function Navbar() {
  return (
    <nav className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-6 sm:px-6 sm:py-8">
      <a
        href="/"
        className="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
      >
        <LogoSparkle />
        <span className="text-xl font-bold tracking-tight sm:text-2xl">
          <span className="bg-gradient-to-r from-slate-900 via-indigo-700 to-violet-700 bg-clip-text text-transparent dark:from-white dark:via-indigo-100 dark:to-violet-200">
            Explainify
          </span>
        </span>
      </a>

      <NavbarActions />
    </nav>
  );
}

function LogoSparkle() {
  return (
    <div
      className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-blue-600 shadow-lg shadow-indigo-500/30 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10"
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-xl bg-indigo-400/20 blur-md" />
      <svg
        className="relative h-5 w-5 text-white drop-shadow-[0_0_6px_rgba(167,139,250,0.8)]"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
        />
      </svg>
    </div>
  );
}
