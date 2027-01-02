import { CheckCircle2, XCircle } from "lucide-react";

interface AboutSectionProps {
  heading: string;
  description: string;
  withoutRevx: string[];
  withRevx: string[];
}

/**
 * Explains why B2B teams switch from manual prospecting to RevXAI.
 */
export function AboutSection({
  heading,
  description,
  withoutRevx,
  withRevx,
}: AboutSectionProps) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">
          Why RevXAI
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {heading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {/* Old manual workflow */}
        <div className="rounded-2xl border border-border bg-surface p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Manual Prospecting
          </h3>
          <ul className="mt-5 space-y-3.5">
            {withoutRevx.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-muted"
              >
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500/80" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* RevXAI workflow */}
        <div className="rounded-2xl border border-primary/30 bg-surface p-6 shadow-lg shadow-indigo-500/5">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-primary">
            With RevXAI
          </h3>
          <ul className="mt-5 space-y-3.5">
            {withRevx.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-foreground"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
