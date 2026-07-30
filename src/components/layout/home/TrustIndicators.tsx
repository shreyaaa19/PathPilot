import { TRUST_STATS } from "@/data/homeContent";

export function TrustIndicators() {
  return (
    <section aria-label="Platform coverage" className="border-y border-[rgb(var(--border-subtle))] bg-[rgb(var(--bg-surface))]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {TRUST_STATS.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-display text-3xl font-semibold text-gradient sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-xs text-[rgb(var(--text-muted))]">{stat.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-[10px] uppercase tracking-wide text-[rgb(var(--text-muted))] sm:text-left">
          Sample coverage figures for this demonstration dataset
        </p>
      </div>
    </section>
  );
}
