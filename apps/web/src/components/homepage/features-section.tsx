"use client";

import type { MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Filter,
  Kanban,
  Layers,
  Send,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

// Map string keys to Lucide icons inside the Client Component
const ICON_MAP = {
  sparkles: Sparkles,
  filter: Filter,
  bot: Bot,
  layers: Layers,
  send: Send,
  kanban: Kanban,
} satisfies Record<string, LucideIcon>;

export type FeatureIconName = keyof typeof ICON_MAP;

export interface FeatureItem {
  icon: FeatureIconName;
  title: string;
  description: string;
  tag?: string;
}

interface FeaturesSectionProps {
  heading: string;
  subheading: string;
  items: FeatureItem[];
}

// Container & item variants for smooth staggered scroll reveal
const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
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

interface FeatureCardProps {
  feature: FeatureItem;
  index: number;
}

/**
 * Individual interactive feature card with cursor-tracking radial glow,
 * smooth hover lift/scale, and top gradient sheen.
 */
function FeatureCard({ feature, index }: FeatureCardProps) {
  const Icon = ICON_MAP[feature.icon];
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(99, 102, 241, 0.16), rgba(16, 185, 129, 0.08) 45%, transparent 75%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <motion.div
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className="group relative overflow-hidden rounded-3xl border border-border bg-surface/85 p-7 shadow-sm backdrop-blur-md transition-colors duration-300 hover:border-primary/45 hover:shadow-xl hover:shadow-indigo-500/10 dark:shadow-black/30"
    >
      {/* Top gradient border sheen revealed on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-linear-to-r from-transparent via-indigo-500 to-emerald-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Live cursor-tracking spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex h-full flex-col">
        {/* Top row: Icon + Tag / Index */}
        <div className="flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-transparent group-hover:bg-linear-to-br group-hover:from-indigo-500 group-hover:to-violet-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-indigo-500/30">
            <Icon className="h-5 w-5" />
          </div>

          <div className="flex items-center gap-2">
            {feature.tag && (
              <span className="rounded-full border border-mint/25 bg-mint/10 px-2.5 py-0.5 text-[11px] font-semibold text-mint">
                {feature.tag}
              </span>
            )}
            <span className="font-heading text-xs font-semibold text-muted/50 transition-colors duration-300 group-hover:text-primary dark:text-white/70">
              0{index + 1}
            </span>
          </div>
        </div>

        {/* Title & description */}
        <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary dark:text-white">
          {feature.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted dark:text-white/85">
          {feature.description}
        </p>

        {/* Subtle interactive footer indicator */}
        <div className="mt-auto flex items-center gap-1 pt-6 text-xs font-medium text-muted opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary group-hover:opacity-100 dark:text-white/90">
          <span>Included in workspace</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Showcases RevXAI's main USPs and modular capabilities with staggered
 * scroll reveals, live cursor-tracking card spotlights, and tactile hover physics.
 */
export function FeaturesSection({
  heading,
  subheading,
  items,
}: FeaturesSectionProps) {
  return (
    <section
      id="features"
      className="relative mx-auto max-w-6xl overflow-hidden px-6 py-24"
    >
      {/* Ambient floating background orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-20 top-16 -z-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-20 bottom-10 -z-10 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl dark:bg-emerald-400/12"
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
          <Layers className="h-3 w-3" />
          Core Features
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl dark:text-white">
          {heading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base dark:text-white/85">
          {subheading}
        </p>
      </motion.div>

      {/* Staggered interactive feature cards grid */}
      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((feature, index) => (
          <FeatureCard key={feature.title} feature={feature} index={index} />
        ))}
      </motion.div>
    </section>
  );
}
