"use client";

import { useRef, type MouseEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { CtaButton } from "@/components/shared/cta-button";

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
 * Interactive hero section with live spring-tracked mouse spotlight,
 * Framer Motion floating glowing orbs, animated typography entrance,
 * shared animated CtaButton, and an interactive KPI preview card.
 */
export function HeroSection({
  badge = "Revved by Intelligence.",
  ctaHref = "/login",
  metrics,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // Raw mouse coordinates in pixels inside the hero section
  const mouseX = useMotionValue(500);
  const mouseY = useMotionValue(260);

  // Smooth spring physics so the glow glides naturally behind the cursor
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.5 });

  // Live cursor-tracking radial spotlight
  const spotlightBackground = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(99, 102, 241, 0.22), rgba(16, 185, 129, 0.08) 38%, transparent 70%)`;

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden pb-24 pt-20 sm:pt-24"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30 bg-[linear-gradient(to_right,rgba(99,102,241,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.07)_1px,transparent_1px)] bg-size-[52px_52px] mask-[radial-gradient(ellipse_at_center,black_45%,transparent_80%)]"
      />

      {/* Live spring-animated mouse spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBackground }}
        className="pointer-events-none absolute inset-0 -z-20"
      />

      {/* Floating ambient glowing orbs (Framer Motion) */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 45, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-12 left-[15%] -z-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/25"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, -40, 25, 0],
          y: [0, 35, -18, 0],
          scale: [1, 0.94, 1.1, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[12%] top-20 -z-10 h-80 w-80 rounded-full bg-emerald-400/18 blur-3xl dark:bg-emerald-400/20"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 20, -30, 0],
          y: [0, -25, 30, 0],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-10 left-1/2 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-500/20"
      />

      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          {/* Animated tagline badge */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface/80 px-4 py-1.5 text-xs font-medium text-foreground shadow-sm backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>{badge}</span>
          </motion.div>

          {/* Hero headline with kinetic gradient */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="mt-7 text-4xl font-bold tracking-tight text-foreground sm:text-6xl sm:leading-[1.08]"
          >
            Discover, qualify, and close B2B leads{" "}
            <span className="bg-linear-to-r from-indigo-500 via-violet-500 to-emerald-400 bg-clip-text text-transparent">
              with live intelligence.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            RevXAI replaces manual spreadsheets and cold guesswork with
            automated discovery batches, AI scoring pipelines, and a unified
            outreach workspace.
          </motion.p>

          {/* Shared animated CTA button + secondary link */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <CtaButton href={ctaHref} size="lg">
              Start Discovering
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </CtaButton>

            <motion.a
              href="#features"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/80 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:border-primary/40 hover:bg-surface-muted"
            >
              Explore Features
            </motion.a>
          </motion.div>
        </div>

        {/* Interactive floating dashboard preview card */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.34, ease: "easeOut" }}
          whileHover={{ y: -4 }}
          className="group relative mx-auto mt-16 max-w-4xl rounded-2xl border border-border bg-surface/85 p-5 shadow-2xl shadow-indigo-500/5 backdrop-blur-xl transition-colors duration-300 hover:border-primary/35 dark:shadow-black/40"
        >
          {/* Subtle top sheen line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent"
          />

          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-3 text-xs font-medium text-muted">
                revxai.in / overview
              </span>
            </div>
            <span className="rounded-full bg-mint/10 px-2.5 py-0.5 text-[10px] font-semibold text-mint">
              Live Pipeline
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.42 + idx * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className="rounded-xl border border-border bg-background/80 p-4 transition-colors duration-200 hover:border-primary/40 hover:bg-surface"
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
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
