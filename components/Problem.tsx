type ProblemProps = {
  copy: string[];
};

export default function Problem({ copy }: ProblemProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="surface-card rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
            Why this consultation matters
          </p>
          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            Clear marketing guidance for businesses that need more consistent customers
          </h2>
        </div>
        <div className="mx-auto mt-8 max-w-3xl space-y-4 text-center text-base leading-7 text-muted sm:text-lg">
          {copy.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
