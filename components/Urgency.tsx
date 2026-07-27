type UrgencyProps = {
  copy: string;
};

export default function Urgency({ copy }: UrgencyProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="surface-card overflow-hidden rounded-3xl border-primary/10 bg-gradient-to-br from-white to-primary/5 p-6 sm:p-8 lg:p-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
            Why now
          </p>
          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            A good time to get a clearer plan
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            {copy}
          </p>
        </div>
      </div>
    </section>
  );
}
