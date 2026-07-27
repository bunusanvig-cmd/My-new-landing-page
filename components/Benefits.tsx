type BenefitsProps = {
  benefits: string[];
};

export default function Benefits({ benefits }: BenefitsProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
          What you get
        </p>
        <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Benefits of your free consultation
        </h2>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {benefits.map((benefit, index) => (
          <article
            key={benefit}
            className="surface-card rounded-3xl p-6 transition duration-200 hover:-translate-y-1"
          >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft text-base font-bold text-primary">
              {String(index + 1).padStart(2, "0")}
            </div>
            <p className="text-base leading-7 text-slate-700">{benefit}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
