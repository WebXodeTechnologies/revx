"use client";

import type { MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { CheckCircle2, Sparkles, XCircle } from "lucide-react";

interface AboutSectionProps {
  heading: string;
  description: string;
  withoutRevx: string[];
  withRevx: string[];
}

/**
 * Interactive side-by-side comparison explaining why B2B teams switch
 * from manual prospecting to RevXAI, featuring cursor-tracking glow,
 * scroll-triggered staggered reveals, and elevated SaaS card styling.
 */
export function AboutSection({
  heading,
  description,
  withoutRevx,
  withRevx,
}: AboutSectionProps) {
  // Cursor tracking for the RevXAI highlight card
  const revxX = useMotionValue(0);
  const revxY = useMotionValue(0);
  const revxSpotlight = useMotionTemplate`radial-gradient(380px circle at ${revxX}px ${revxY}px, rgba(99, 102, 241, 0.16), rgba(16, 185, 129, 0.08) 45%, transparent 75%)`;

  // Subtle cursor tracking for the manual comparison card
  const manualX = useMotionValue(0);
  const manualY = useMotionValue(0);
  const manualSpotlight = useMotionTemplate`radial-gradient(340px circle at ${manualX}px ${manualY}px, rgba(244, 63, 94, 0.1), transparent 70%)`;

  function trackCursor(
    e: MouseEvent<HTMLDivElement>,
    x: ReturnType<typeof useMotionValue<number>>,
    y: ReturnType<typeof useMotionValue<number>>,
  ) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  }

  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl px-6 py-24 overflow-hidden"
    >
      {/* Subtle ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-80 w-152 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/8 blur-3xl dark:bg-indigo-500/12"
      />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary">
          <Sparkles className="h-3 w-3" />
          Why RevXAI
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {heading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      </motion.div>

      {/* Side-by-side interactive comparison cards */}
      <div className="relative mt-14 grid gap-6 md:grid-cols-2">
        {/* Floating VS divider badge (desktop only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface font-heading text-xs font-bold text-muted shadow-lg md:flex"
        >
          VS
        </div>

        {/* Old manual workflow card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          onMouseMove={(e) => trackCursor(e, manualX, manualY)}
          className="group relative overflow-hidden rounded-3xl border border-border bg-surface/80 p-7 backdrop-blur-md transition-colors duration-300 hover:border-rose-500/30"
        >
          {/* Hover spotlight */}
          <motion.div
            aria-hidden="true"
            style={{ background: manualSpotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          <div className="relative flex items-center justify-between border-b border-border pb-4">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
                Manual Prospecting
              </h3>
              <p className="mt-0.5 text-xs text-muted/80">
                Slow, error-prone, disconnected
              </p>
            </div>
            <span className="rounded-full bg-rose-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rose-500">
              Legacy
            </span>
          </div>

          <ul className="relative mt-6 space-y-3">
            {withoutRevx.map((item, idx) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.1 + idx * 0.06 }}
                className="flex items-start gap-3 rounded-xl border border-transparent p-2.5 text-sm text-muted transition-all duration-200 hover:border-border hover:bg-background/60"
              >
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-500">
                  <XCircle className="h-3.5 w-3.5" />
                </div>
                <span className="leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* RevXAI automated workflow card */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          onMouseMove={(e) => trackCursor(e, revxX, revxY)}
          whileHover={{ y: -3 }}
          className="group relative overflow-hidden rounded-3xl border border-primary/35 bg-surface p-7 shadow-xl shadow-indigo-500/10 backdrop-blur-md transition-all duration-300 hover:border-primary/60 hover:shadow-indigo-500/20 dark:shadow-black/40"
        >
          {/* Top gradient sheen line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-linear-to-r from-transparent via-indigo-500 to-emerald-400 opacity-80"
          />

          {/* Interactive cursor-tracking spotlight */}
          <motion.div
            aria-hidden="true"
            style={{ background: revxSpotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          <div className="relative flex items-center justify-between border-b border-border pb-4">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-primary">
                With RevXAI
              </h3>
              <p className="mt-0.5 text-xs text-muted">
                Automated, scored, unified
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              Recommended
            </span>
          </div>

          <ul className="relative mt-6 space-y-3">
            {withRevx.map((item, idx) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.14 + idx * 0.06 }}
                className="flex items-start gap-3 rounded-xl border border-transparent p-2.5 text-sm text-foreground transition-all duration-200 hover:translate-x-1 hover:border-primary/25 hover:bg-primary/5"
              >
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-mint/15 text-mint">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </div>
                <span className="leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
