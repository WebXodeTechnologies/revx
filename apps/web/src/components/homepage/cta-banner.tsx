import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBannerProps {
  heading: string;
  subheading: string;
  ctaLabel?: string;
  ctaHref?: string;
}

/**
 * High-contrast conversion banner placed above the footer.
 */
export function CtaBanner({
  heading,
  subheading,
  ctaLabel = "Xplore RevXAI Now",
  ctaHref = "/login",
}: CtaBannerProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-linear-to-br from-indigo-600 via-violet-600 to-indigo-700 p-10 text-center text-white shadow-2xl shadow-indigo-500/20 sm:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl"
        />
        <h2 className="relative text-3xl font-bold tracking-tight sm:text-4xl">
          {heading}
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-sm text-indigo-100 sm:text-base">
          {subheading}
        </p>
        <div className="relative mt-8 flex justify-center">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-indigo-700 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-indigo-50"
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
