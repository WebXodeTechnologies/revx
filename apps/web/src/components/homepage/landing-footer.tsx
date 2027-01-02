"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaGlobe, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Benefits", href: "#benefits" },
];

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/ak220193",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/akashsm-dev/",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/vicky.jacky.3?avpt=MWlieWtsZ3UzM2Vk",
    icon: FaInstagram,
  },
  {
    label: "Webxode Technologies",
    href: "https://webxode.com",
    icon: FaGlobe,
  },
];

/**
 * Minimalist, high-polish SaaS footer for the RevXAI landing page
 * featuring the brand logo, section links, and Webxode Technologies social icons.
 */
export function LandingFooter() {
  return (
    <footer className="relative border-t border-border bg-background/80 backdrop-blur-md">
      {/* Subtle top gradient sheen divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand logo + tagline */}
          <Link
            href="/"
            className="group flex items-center gap-3 transition-transform duration-200 hover:scale-[1.02]"
          >
            <Image
              src="/logo/revxai-logo1.png"
              alt="RevXAI Logo"
              width={56}
              height={56}
              className="h-20 w-20 rounded-lg object-contain"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-heading  font-bold tracking-tight text-foreground dark:text-white text-2xl">
                RevX<span className="text-primary space-x-0.5">AI</span>
              </span>
              <span className="text-[12px] font-medium tracking-wide text-muted dark:text-white">
                Revved by Intelligence
              </span>
            </div>
          </Link>

          {/* Navigation links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-muted dark:text-white/80">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors duration-200 hover:text-primary dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/login"
              className="font-semibold text-primary transition-colors duration-200 hover:text-primary-hover"
            >
              Xplore
            </Link>
          </nav>

          {/* Social media icon links */}
          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors duration-200 hover:border-primary/40 hover:bg-primary/10 hover:text-primary dark:text-white/80 dark:hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom bar: copyright & Webxode attribution */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-6 text-xs text-muted sm:flex-row dark:text-white/70">
          <p>© 2027 Webxode Technologies. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.25, 1, 1.18, 1] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                repeatDelay: 0.6,
                ease: "easeInOut",
              }}
              className="inline-block"
            >
              ❤️
            </motion.span>
            by{" "}
            <a
              href="https://webxode.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground transition-colors hover:text-primary dark:text-white"
            >
              Webxode Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
