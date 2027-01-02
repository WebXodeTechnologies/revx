"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { FaGoogle } from "react-icons/fa";
import { Loader2 } from "lucide-react";

interface GoogleAuthButtonProps {
  label?: string;
}

export function GoogleAuthButton({
  label = "Continue with Google",
}: GoogleAuthButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleGoogleLogin() {
    setIsLoading(true);
    try {
      await signIn("google", { callbackUrl: "/overview" });
    } catch {
      setIsLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleGoogleLogin}
      disabled={isLoading}
      className="flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-background/90 px-4 py-3 text-sm font-semibold text-foreground shadow-sm transition-all duration-200 hover:border-primary/40 hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-60 dark:text-white dark:hover:bg-white/5"
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin text-primary" />
      ) : (
        <FaGoogle className="h-4 w-4 text-primary" />
      )}
      <span>{isLoading ? "Connecting to Google..." : label}</span>
    </button>
  );
}
