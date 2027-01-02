"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { CtaButton } from "@/components/shared/cta-button";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Benefits", href: "#benefits" },
];

interface LandingNavbarProps {
  /** Destination route for the primary Xplore CTA */
  ctaHref?: string;
}

/**
 * Glassmorphism sticky top navigation bar with scroll-aware elevation,
 * animated sliding hover/active pills, RevX logo + tagline, theme toggle,
 * reusable animated Xplore CTA button, and a full-screen slide-in mobile drawer.
 */
export function LandingNavbar({ ctaHref = "/login" }: LandingNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#about");
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Subtle elevation shift when user scrolls past the top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Automatically highlight the active section while scrolling
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.1 },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Prevent background page scroll while the full-screen mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="sticky top-0 z-40 w-full px-4 pt-4"
      >
        <div
          className={`mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl border px-5 backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? "border-primary/25 bg-surface/80 shadow-xl shadow-indigo-500/5 dark:shadow-black/40"
              : "border-border/80 bg-surface/55 shadow-lg shadow-black/3 dark:shadow-black/25"
          }`}
        >
          {/* Brand logo + product name & tagline */}
          <Link
            href="/"
            className="group flex items-center gap-3 transition-transform duration-200 hover:scale-[1.02]"
          >
            <Image
              src="/logo/revxai-logo1.png"
              alt="RevXAI Logo"
              width={40}
              height={40}
              priority
              className="h-9 w-9 rounded-lg object-contain"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-heading text-base font-bold tracking-tight text-foreground">
                RevX<span className="text-primary">AI</span>
              </span>
              <span className="text-[10px] font-medium tracking-wide text-muted">
                Revved by Intelligence
              </span>
            </div>
          </Link>

          {/* Center section navigation with sliding Framer Motion pill */}
          <nav
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden items-center gap-1 rounded-xl border border-border/60 bg-background/50 p-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isHighlighted = (hoveredHref ?? activeHref) === link.href;
              const isActive = activeHref === link.href;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  onClick={() => setActiveHref(link.href)}
                  className={`relative rounded-lg px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg border border-primary/20 bg-primary/10 dark:bg-primary/15"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right actions: ThemeToggle, Xplore CTA, and mobile menu trigger */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            <div className="hidden sm:inline-flex">
              <CtaButton href={ctaHref} size="sm">
                Xplore
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </CtaButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:bg-surface-muted hover:text-foreground md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-screen left slide-in mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Dimmed blur backdrop */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
            />

            {/* Full-screen panel sliding smoothly from the left */}
            <motion.aside
              key="mobile-drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 32,
              }}
              className="fixed inset-0 z-50 flex h-dvh w-full flex-col justify-between bg-background/95 p-6 backdrop-blur-2xl md:hidden"
            >
              {/* Top bar inside mobile drawer */}
              <div className="flex items-center justify-between border-b border-border pb-5">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3"
                >
                  <Image
                    src="/logo/revxai-logo1.png"
                    alt="RevXAI Logo"
                    width={40}
                    height={40}
                    className="h-9 w-9 rounded-lg object-contain"
                  />
                  <div className="flex flex-col leading-tight">
                    <span className="font-heading text-base font-bold tracking-tight text-foreground">
                      RevX<span className="text-primary">AI</span>
                    </span>
                    <span className="text-[10px] font-medium tracking-wide text-muted">
                      Revved by Intelligence
                    </span>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:bg-surface-muted"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Staggered navigation links */}
              <nav className="flex flex-1 flex-col justify-center gap-3 py-8">
                {NAV_LINKS.map((link, index) => {
                  const isActive = activeHref === link.href;
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.08 + index * 0.06,
                        ease: "easeOut",
                      }}
                      onClick={() => {
                        setActiveHref(link.href);
                        setMobileOpen(false);
                      }}
                      className={`group flex items-center justify-between rounded-2xl border px-5 py-4 font-heading text-2xl font-semibold transition-all ${
                        isActive
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : "border-transparent text-foreground hover:border-border hover:bg-surface"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-5 w-5 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
                    </motion.a>
                  );
                })}
              </nav>

              {/* Bottom CTA inside mobile drawer */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.3, delay: 0.22 }}
                className="border-t border-border pt-5"
              >
                <CtaButton
                  href={ctaHref}
                  size="lg"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Xplore RevXAI
                  <ArrowUpRight className="h-4 w-4" />
                </CtaButton>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
