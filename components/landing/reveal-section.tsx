"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PartyPopper } from "lucide-react";
import { CountdownTiles } from "@/components/countdown";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";

export function RevealSection() {
  const { now, revealAt, revealed, ready, season } = useReveal();
  return (
    <section id="reveal" className="container py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2.5rem] border bg-card px-6 py-14 text-center shadow-soft sm:px-12"
      >
        <div className="pointer-events-none absolute -left-16 -top-16 size-56 rounded-full bg-moo-pink/25 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-10 size-64 rounded-full bg-moo-grass/20 blur-2xl" />
        <div className="relative flex flex-col items-center gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="text-5xl sm:text-6xl">{revealed ? "The herd has been revealed!" : "MOO Countdown"}</h2>
            <p className="text-muted-foreground sm:text-lg">
              {revealed
                ? `Season ${season}'s likes and followers are now public.`
                : "Revealing every follower and like in…"}
            </p>
          </div>
          {revealed ? (
            <Button asChild size="lg" variant="pink">
              <Link href="/hall-of-fame">
                <PartyPopper /> See the Hall of Fame
              </Link>
            </Button>
          ) : (
            <>
              <CountdownTiles now={now} revealAt={revealAt} />
              {ready && (
                <p className="text-sm text-muted-foreground">
                  Reveal Week opens {new Date(revealAt).toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}
                </p>
              )}
            </>
          )}
        </div>
      </motion.div>
    </section>
  );
}
