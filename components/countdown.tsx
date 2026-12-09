"use client";

import { AnimatePresence, motion } from "framer-motion";
import { countdownParts } from "@/convex/lib/reveal";
import { cn } from "@/lib/utils";

function Tile({ value, label, compact }: { value: number | null; label: string; compact?: boolean }) {
  const text = value === null ? "--" : String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden rounded-2xl border bg-card font-display shadow-soft tabular-nums",
          compact ? "h-14 w-[3.25rem] text-3xl" : "h-20 w-[4.5rem] text-5xl sm:h-28 sm:w-24 sm:text-7xl",
        )}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            initial={{ y: "-60%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "60%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
        <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-border" />
      </div>
      <span className={cn("font-bold uppercase tracking-widest text-muted-foreground", compact ? "text-[10px]" : "text-xs")}>{label}</span>
    </div>
  );
}

export function CountdownTiles({ now, revealAt, compact }: { now: number | null; revealAt: number; compact?: boolean }) {
  const parts = now === null ? null : countdownParts(now, revealAt);
  return (
    <div className={cn("flex items-start justify-center", compact ? "gap-3" : "gap-3 sm:gap-5")} role="timer" aria-live="off">
      <Tile compact={compact} value={parts?.days ?? null} label="days" />
      <Tile compact={compact} value={parts?.hours ?? null} label="hours" />
      <Tile compact={compact} value={parts?.minutes ?? null} label="min" />
      <Tile compact={compact} value={parts?.seconds ?? null} label="sec" />
    </div>
  );
}
