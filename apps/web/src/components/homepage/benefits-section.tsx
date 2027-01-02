"use client";

import type { MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { TrendingUp } from "lucide-react";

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

// Container & item variants for smooth staggered scroll reveal
const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

interface BenefitCardProps {
  stat: BenefitStat;
  index: number;
}

/**
 * Individual interactive stat card with cursor-tracking glow,
 * gradient metric typography, hover lift/scale, and crisp dark-mode contrast.
 */
function BenefitCard({ stat, index }: BenefitCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(16, 185, 129, 0.16), rgba(99, 102, 241, 0.1) 50%, transparent 78%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <motion.div
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -6, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-background/85 p-6 backdrop-blur-md transition-colors duration-300 hover:border-mint/45 hover:shadow-xl hover:shadow-emerald-500/10 dark:shadow-black/30"
    >
      {/* Top gradient accent bar revealed on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] bg-linear-to-r from-transparent via-emerald-400 to-indigo-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Live cursor-tracking spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex h-full flex-col">
        {/* Metric + subtle index */}
        <div className="flex items-start justify-between gap-2">
          <p className="bg-linear-to-r from-indigo-500 via-violet-500 to-emerald-400 bg-clip-text font-heading text-4xl font-bold tracking-tight text-transparent transition-transform duration-300 group-hover:scale-105">
            {stat.value}
          </p>
          <span className="font-heading text-xs font-semibold text-muted/50 transition-colors duration-300 group-hover:text-mint dark:text-white/60">
            0{index + 1}
          </span>
        </div>

        {/* Label & description */}
        <p className="mt-4 text-sm font-semibold text-foreground transition-colors duration-200 group-hover:text-primary dark:text-white">
          {stat.label}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-muted dark:text-white/85">
          {stat.description}
        </p>
      </div>
    </motion.div>
  );
}

/**
 * Highlights measurable outcomes teams gain by running outbound on RevXAI,
 * wrapped in an elevated glassmorphic container with staggered animations.
 */
export function BenefitsSection({
  heading,
  subheading,
  stats,
}: BenefitsSectionProps) {
  return (
    <section
      id="benefits"
      className="relative mx-auto max-w-6xl overflow-hidden px-6 py-24"
    >
      {/* Glassmorphic container shell */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/85 p-8 shadow-xl shadow-indigo-500/5 backdrop-blur-xl sm:p-12 dark:shadow-black/35">
        {/* Top gradient sheen line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-[1.5px] bg-linear-to-r from-transparent via-emerald-400/70 to-indigo-500/70"
        />

        {/* Ambient floating glowing orbs */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 35, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-emerald-400/12 blur-3xl dark:bg-emerald-400/15"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -30, 0], y: [0, 22, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-20 -left-16 -z-10 h-64 w-64 rounded-full bg-indigo-500/12 blur-3xl dark:bg-indigo-500/18"
        />

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/25 bg-mint/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-mint">
            <TrendingUp className="h-3 w-3" />
            Platform Benefits
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl dark:text-white">
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base dark:text-white/85">
            {subheading}
          </p>
        </motion.div>

        {/* Staggered interactive stat cards grid */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <BenefitCard key={stat.label} stat={stat} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
