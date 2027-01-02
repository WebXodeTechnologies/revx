"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

interface PreviewMetric {
  label: string;
  value: string;
  note: string;
  tone?: "default" | "mint" | "primary";
}

interface HeroSectionProps {
  badge?: string;
  ctaHref?: string;
  metrics: PreviewMetric[];
}

/**
 * Interactive hero section featuring live cursor-tracking light orbs,
 * animated radial glow, and a compact dashboard KPI preview.
 */
export function HeroSection({
  badge = "Revved by Intelligence.",
  ctaHref = "/login",
  metrics,
}: HeroSectionProps) {
  // Normalized mouse position relative to the hero container
  const [cursor, setCursor] = useState({ x: 50, y: 40, active: false });

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y, active: true });
  }

  function handleMouseLeave() {
    setCursor((prev) => ({ ...prev, active: false }));
  }

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden pb-24 pt-20"
    >
      {/* Subtle animated background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(99,102,241,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.06)_1px,transparent_1px)] bg-size-[48px_48px]"
      />

      {/* Interactive cursor-following spotlight orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500"
        style={{
          opacity: cursor.active ? 1 : 0.55,
          background: `radial-gradient(520px circle at ${cursor.x}% ${cursor.y}%, rgba(99, 102, 241, 0.18), transparent 60%)`,
        }}
      />

      {/* Ambient floating light orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 28, 0], y: [0, -18, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/4 top-12 -z-10 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -24, 0], y: [0, 22, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-1/4 top-28 -z-10 h-64 w-64 rounded-full bg-emerald-400/12 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          {/* Live tagline pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3.5 py-1 text-xs font-medium text-muted backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            {badge}
          </motion.div>

          {/* Main hero headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl"
          >
            Discover, qualify, and close B2B leads{" "}
            <span className="bg-linear-to-r from-indigo-500 via-violet-500 to-emerald-400 bg-clip-text text-transparent">
              with live intelligence.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            RevXAI replaces manual spreadsheets and cold guesswork with
            automated discovery batches, AI scoring pipelines, and a unified
            outreach workspace.
          </motion.p>

          {/* CTA group */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 hover:bg-primary-hover"
            >
              Start Discovering
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/80 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:bg-surface-muted"
            >
              Explore Features
            </a>
          </motion.div>
        </div>

        {/* Live preview card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-16 max-w-4xl rounded-2xl border border-border bg-surface/90 p-5 shadow-2xl shadow-black/5 backdrop-blur-md dark:shadow-black/35"
        >
          <div className="flex items-center gap-1.5 border-b border-border pb-3">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-3 text-xs text-muted">
              revxai.in / overview
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-border bg-background/80 p-4 transition-colors hover:border-primary/40"
              >
                <p className="text-xs font-medium text-muted">{metric.label}</p>
                <p className="mt-2 font-heading text-2xl font-bold text-foreground">
                  {metric.value}
                </p>
                <p
                  className={
                    metric.tone === "mint"
                      ? "mt-1 text-xs font-medium text-mint"
                      : metric.tone === "primary"
                        ? "mt-1 text-xs font-medium text-primary"
                        : "mt-1 text-xs text-muted"
                  }
                >
                  {metric.note}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
