"use client";

import type { MouseEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { CtaButton } from "@/components/shared/cta-button";

interface CtaBannerProps {
  heading: string;
  subheading: string;
  ctaLabel?: string;
  ctaHref?: string;
}

/**
 * High-contrast interactive conversion banner placed above the footer,
 * featuring live cursor-tracking glow, floating ambient orbs, subtle grid texture,
 * and the shared animated CtaButton.
 */
export function CtaBanner({
  heading,
  subheading,
  ctaLabel = "Xplore RevXAI Now",
  ctaHref = "/login",
}: CtaBannerProps) {
  const mouseX = useMotionValue(420);
  const mouseY = useMotionValue(180);

  const smoothX = useSpring(mouseX, { stiffness: 130, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 130, damping: 24, mass: 0.5 });

  const spotlight = useMotionTemplate`radial-gradient(460px circle at ${smoothX}px ${smoothY}px, rgba(255, 255, 255, 0.16), rgba(16, 185, 129, 0.14) 40%, transparent 72%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
        onMouseMove={handleMouseMove}
        className="group relative overflow-hidden rounded-3xl border border-indigo-400/30 bg-linear-to-br from-indigo-600 via-violet-600 to-indigo-700 p-10 text-center text-white shadow-2xl shadow-indigo-500/25 sm:p-16"
      >
        {/* Subtle architectural grid overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[44px_44px] mask-[radial-gradient(ellipse_at_center,black_45%,transparent_80%)]"
        />

        {/* Top gradient sheen line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-[1.5px] bg-linear-to-r from-transparent via-emerald-300/90 to-transparent"
        />

        {/* Live cursor-tracking radial spotlight */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Floating ambient glowing orbs */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -30, 0], y: [0, 22, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-400/25 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 28, 0], y: [0, -24, 0], scale: [1, 0.94, 1.08, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl"
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-white backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-emerald-300" />
            Ready to Scale
          </span>

          <h2 className="mt-5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {heading}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-indigo-100 sm:text-base">
            {subheading}
          </p>

          <div className="mt-9 flex justify-center">
            <CtaButton href={ctaHref} size="lg">
              {ctaLabel}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </CtaButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
