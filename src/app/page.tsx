import { ExplainForm } from "@/components/ExplainForm";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-zinc-950">
      <BackgroundGlow />

      <div className="relative flex min-h-screen flex-col">
        <Header />

        <main className="flex flex-1 flex-col items-center justify-center gap-10 pb-16 pt-8 sm:gap-12 sm:pb-20 sm:pt-10">
          <Hero />
          <ExplainForm />
        </main>

        <footer className="pb-6 text-center text-xs text-zinc-600">
          Built for curious minds
        </footer>
      </div>
    </div>
  );
}

function BackgroundGlow() {
  return (
    <>
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-violet-500/5 blur-3xl"
        aria-hidden="true"
      />
    </>
  );
}
