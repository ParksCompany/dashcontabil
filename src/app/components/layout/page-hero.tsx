export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="reveal relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-linear-to-br from-indigo-600 via-indigo-700 to-violet-800 p-6 text-white shadow-xl shadow-indigo-900/15 sm:p-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-white/10 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-fuchsia-400/20 blur-3xl"
      />
      <div className="relative flex flex-col gap-2">
        <span className="text-xs font-medium tracking-widest text-indigo-200 uppercase">
          {eyebrow}
        </span>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h1>
        <p className="max-w-xl text-sm text-indigo-100">{description}</p>
      </div>
      {children && <div className="relative flex flex-col">{children}</div>}
    </section>
  );
}
