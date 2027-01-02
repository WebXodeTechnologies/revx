"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Zap } from "lucide-react";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("revx-preloader-seen");
    if (alreadySeen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("revx-preloader-seen", "1");
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: "easeInOut" },
          }}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-background"
        >
          {/* Ambient glow */}
          <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-primary/15 blur-3xl" />

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative flex flex-col items-center gap-4"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500 to-violet-600 shadow-xl shadow-indigo-500/25">
              <Zap className="h-7 w-7 text-white" />
            </div>

            <div className="text-center">
              <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                RevX<span className="text-primary">AI</span>
              </h1>
              <p className="mt-0.5 text-xs font-medium tracking-wide text-muted">
                Revved by Intelligence.
              </p>
            </div>

            {/* Minimal loading bar */}
            <div className="mt-2 h-1 w-40 overflow-hidden rounded-full bg-surface-muted">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.25, ease: "easeInOut" }}
                className="h-full w-full rounded-full bg-linear-to-r from-indigo-500 to-emerald-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
