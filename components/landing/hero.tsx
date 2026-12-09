"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, EyeOff, Heart, Users } from "lucide-react";
import CowImage from "@/assets/cow/index.svg";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const item = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 120, damping: 18 } } };

export function Hero() {
  const { season } = useReveal();
  return (
    <section className="relative isolate overflow-hidden cow-print">
      <div className="container grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col items-start gap-6">
          <motion.div variants={item}>
            <Badge variant="outline">
              <span className="size-2 animate-pulse rounded-full bg-moo-grass" /> Season {season} is grazing
            </Badge>
          </motion.div>
          <motion.h1 variants={item} className="text-balance text-6xl leading-[1.05] sm:text-7xl xl:text-8xl">
            Stress-free <br />
            social media <br />
            <span className="relative inline-block">
              experience.
              <svg viewBox="0 0 300 14" className="absolute -bottom-2 left-0 w-full text-moo-pink" fill="none" aria-hidden>
                <motion.path
                  d="M3 9c60-8 120-8 180-3s80 3 114-1"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
                />
              </svg>
            </span>
          </motion.h1>
          <motion.p variants={item} className="max-w-xl text-lg text-muted-foreground">
            MOO is the social app with <strong className="text-foreground">no usernames and no numbers</strong>. Just posting, liking, sharing and following. At the end
            of the year every count is revealed to everyone, then the herd starts fresh.
          </motion.p>
          <motion.div variants={item} className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/sign-up">
                Join MOO <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#how">See how it works</Link>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 90, damping: 16, delay: 0.2 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute inset-6 -z-10 rotate-3 rounded-[2.5rem] bg-secondary" />
          <div className="absolute inset-6 -z-10 -rotate-2 rounded-[2.5rem] border bg-card/70" />
          <Image src={CowImage} alt="A cow typing on a laptop" priority className="animate-moo-float h-auto w-full p-8" />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -left-2 top-8 flex items-center gap-2 rounded-2xl border bg-card px-4 py-2.5 text-sm font-bold shadow-soft sm:-left-6"
          >
            <Heart className="size-4 fill-moo-pink text-moo-pink" /> Likes: <span className="font-display text-xl">???</span>
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute -right-2 top-1/2 flex items-center gap-2 rounded-2xl border bg-card px-4 py-2.5 text-sm font-bold shadow-soft sm:-right-6"
          >
            <Users className="size-4 text-moo-grass" /> Followers: <span className="font-display text-xl">???</span>
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-2 left-10 flex items-center gap-2 rounded-2xl border bg-card px-4 py-2.5 text-sm font-bold shadow-soft"
          >
            <EyeOff className="size-4" /> No username needed
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
