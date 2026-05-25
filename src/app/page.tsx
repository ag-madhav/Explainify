import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ExplainForm } from "@/components/ExplainForm";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />

      <div className="relative flex min-h-screen flex-col">
        <Navbar />

        <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center gap-10 px-4 pb-16 pt-2 sm:gap-14 sm:pb-20 sm:pt-4">
          <Hero />
          <ExplainForm />
        </main>

        <footer className="pb-8 text-center">
          <p className="text-xs text-muted">© Explainify</p>
        </footer>
      </div>
    </div>
  );
}
