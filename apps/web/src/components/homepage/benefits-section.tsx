export interface BenefitStat {
  value: string;
  label: string;
  description: string;
}

interface BenefitsSectionProps {
  heading: string;
  subheading: string;
  stats: BenefitStat[];
}

/**
 * Highlights measurable outcomes teams gain by running outbound on RevXAI.
 */
export function BenefitsSection({
  heading,
  subheading,
  stats,
}: BenefitsSectionProps) {
  return (
    <section id="benefits" className="mx-auto max-w-6xl px-6 py-20">
      <div className="rounded-3xl border border-border bg-surface p-8 sm:p-12">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-mint">
            Platform Benefits
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base">{subheading}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-background p-5"
            >
              <p className="font-heading text-3xl font-bold text-primary">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-foreground">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
