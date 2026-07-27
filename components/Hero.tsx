type HeroProps = {
  headline: string;
  subheadline: string;
  description: string;
  ctaText: string;
};

export default function Hero({
  headline,
  subheadline,
  description,
  ctaText
}: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-hero-grid bg-[length:42px_42px] opacity-[0.18]" />
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6 sm:pb-12 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex rounded-full border border-primary/15 bg-white/70 px-4 py-2 text-sm font-semibold text-primary shadow-sm">
            Free one-to-one AI marketing consultation
          </div>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-text sm:text-5xl md:text-6xl lg:text-7xl">
            {headline.split("AI Marketing Plan")[0]}
            <span className="text-primary">AI Marketing Plan</span>
            {headline.split("AI Marketing Plan")[1]}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
            {subheadline}
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            {description}
          </p>
          <div className="mt-10 flex justify-center">
            <a
              href="#booking-form"
              className="focus-ring inline-flex min-h-14 items-center justify-center rounded-full bg-primary px-7 py-4 text-base font-semibold text-white shadow-glow transition duration-200 hover:-translate-y-0.5 hover:bg-[#1d4ed8]"
            >
              {ctaText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
