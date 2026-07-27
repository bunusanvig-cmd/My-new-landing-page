type ProcessProps = {
  steps: string[];
};

export default function Process({ steps }: ProcessProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
          Simple process
        </p>
        <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Three clear steps
        </h2>
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {steps.map((step, index) => (
          <article
            key={step}
            className="surface-card rounded-3xl p-6 sm:p-7"
          >
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-base font-semibold text-white">
              {index + 1}
            </div>
            <h3 className="font-heading text-xl font-semibold text-text">
              Step {index + 1}
            </h3>
            <p className="mt-3 text-base leading-7 text-slate-600">{step}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
