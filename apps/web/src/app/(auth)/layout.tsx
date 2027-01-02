"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.06)_1px,transparent_1px)] bg-size-[44px_44px] mask-[radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />

      {/* Ambient floating glowing orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 30, 0], y: [0, -24, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none fixed -left-24 top-10 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -28, 0], y: [0, 22, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none fixed -right-24 bottom-10 h-80 w-80 rounded-full bg-emerald-400/12 blur-3xl dark:bg-emerald-400/15"
      />

      {/* Top minimal bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/70 px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur-md transition-all duration-200 hover:border-primary/40 hover:text-primary dark:text-white/85 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to home
        </Link>

        <ThemeToggle />
      </header>

      {/* Centered auth card container */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-16 pt-2">
        {/* Elevated brand lockup */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
          className="mb-8"
        >
          <Link
            href="/"
            className="group flex items-center gap-4 transition-transform duration-200 hover:scale-[1.02]"
          >
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-border/80 bg-white/90 p-2 shadow-lg shadow-indigo-500/10 ring-1 ring-indigo-500/10 backdrop-blur-md transition-shadow duration-200 group-hover:shadow-indigo-500/20 sm:h-16 sm:w-16 dark:border-white/15 dark:bg-white/10 dark:shadow-black/40 dark:ring-white/10">
              <Image
                src="/logo/revxai-logo1.png"
                alt="RevXAI Logo"
                width={64}
                height={64}
                priority
                className="h-full w-full rounded-xl object-contain"
              />
            </div>

            <div className="flex flex-col leading-none">
              <span className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                RevX
                <span className="bg-linear-to-r from-indigo-600 via-violet-500 to-emerald-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-emerald-400">
                  AI
                </span>
              </span>
              <span className="mt-1.5 text-xs font-semibold tracking-wide text-slate-600 sm:text-sm dark:text-white/80">
                Revved by Intelligence
              </span>
            </div>
          </Link>
        </motion.div>

        {/* Form card shell */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-surface/90 p-8 shadow-2xl shadow-indigo-500/10 backdrop-blur-xl sm:p-9 dark:border-white/10 dark:shadow-black/50"
        >
          {/* Top gradient sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-0.5 bg-linear-to-r from-transparent via-indigo-500 to-emerald-400"
          />
          {children}
        </motion.div>
      </main>
    </div>
  );
}
