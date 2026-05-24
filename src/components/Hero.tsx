interface HeroProps {
  title?: string;
  subtitle?: string;
}

export function Hero({
  title = "Understand anything, instantly.",
  subtitle = "Paste a topic, article, or question — we'll explain it in the style that fits you best.",
}: HeroProps) {
  return (
    <section className="mx-auto max-w-2xl px-4 text-center">
      <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
        {subtitle}
      </p>
    </section>
  );
}
