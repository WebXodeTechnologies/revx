import Link from "next/link";
import { Zap } from "lucide-react";

/**
 * Minimalist SaaS footer for the RevXAI public landing page.
 */
export function LandingFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-linear-to-br from-indigo-500 to-violet-600">
            <Zap className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="font-heading text-sm font-bold text-foreground">
            RevX<span className="text-primary">AI</span>
          </span>
        </Link>

        <div className="flex items-center gap-6 text-xs font-medium text-muted">
          <a href="#about" className="hover:text-foreground">
            About
          </a>
          <a href="#features" className="hover:text-foreground">
            Features
          </a>
          <a href="#benefits" className="hover:text-foreground">
            Benefits
          </a>
          <Link href="/login" className="hover:text-foreground">
            Xplore
          </Link>
        </div>

        <p className="text-xs text-muted">
          © 2027 Webxode Technologies. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
