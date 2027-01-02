"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CtaButtonProps {
  /** Destination route (renders a Next.js Link) */
  href?: string;
  /** Click handler when used as a button */
  onClick?: () => void;
  /** Button content */
  children: React.ReactNode;
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Optional extra classes for the outer wrapper */
  className?: string;
  /** Button type when not rendering as a Link */
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const SIZE_CLASSES = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-sm",
};

/**
 * Reusable RevXAI primary CTA button featuring a clean gradient fill,
 * subtle hover scale, and a sequential animated border beam on hover.
 */
export function CtaButton({
  href,
  onClick,
  children,
  size = "md",
  className,
  type = "button",
  disabled = false,
}: CtaButtonProps) {
  const inner = (
    <motion.span
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      className={cn(
        "group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-xl p-[1.5px] shadow-lg shadow-indigo-500/20 transition-shadow duration-300 hover:shadow-indigo-500/40",
        disabled && "pointer-events-none opacity-60",
        className,
      )}
    >
      {/* Sequential animated rotating border beam (intensifies on hover) */}
      <motion.span
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -inset-full bg-[conic-gradient(from_90deg_at_50%_50%,#6366f1_0%,#10b981_25%,transparent_50%,#818cf8_75%,#6366f1_100%)] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Inner gradient surface */}
      <span
        className={cn(
          "relative inline-flex w-full items-center justify-center gap-2 rounded-[10.5px] bg-linear-to-r from-indigo-600 via-violet-600 to-indigo-500 font-semibold text-white transition-all duration-300 group-hover:from-indigo-500 group-hover:via-violet-500 group-hover:to-emerald-500",
          SIZE_CLASSES[size],
        )}
      >
        {children}
      </span>
    </motion.span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex">
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="inline-flex bg-transparent p-0"
    >
      {inner}
    </button>
  );
}
