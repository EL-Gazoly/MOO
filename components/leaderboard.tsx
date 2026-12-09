"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { motion } from "framer-motion";
import { Crown, Heart, Lock, Users } from "lucide-react";
import { CountdownTiles } from "@/components/countdown";
import { CowAvatar } from "@/components/cow-avatar";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

export function Leaderboard() {
  const { season: current, revealed, now, revealAt, ready } = useReveal();
  const [picked, setPicked] = useState<number | null>(null);
  const season = picked ?? current;
  const data = useQuery(api.reveal.leaderboard, { season, revealHint: revealed });
  const seasons = [current, current - 1];

  return (
    <div className="flex flex-col gap-8">
      <div className="inline-flex self-start rounded-full border bg-card p-1">
        {seasons.map((s) => (
          <button key={s} onClick={() => setPicked(s)} className={cn("rounded-full px-4 py-1.5 text-sm font-bold transition-colors", season === s ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
            Season {s}
          </button>
        ))}
      </div>

      {data === undefined && <Skeleton className="h-72" />}

      {data?.locked && (
        <Card className="flex flex-col items-center gap-6 px-6 py-14 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-secondary">
            <Lock className="size-7" />
          </span>
          <h2 className="text-4xl">The Hall of Fame is locked</h2>
          <p className="max-w-md text-muted-foreground">Season {season}&apos;s likes and followers stay secret until Reveal Week. Come back when the countdown hits zero.</p>
          <CountdownTiles now={ready ? now : null} revealAt={revealAt} />
        </Card>
      )}

      {data && !data.locked && (
        <div className="grid gap-8 lg:grid-cols-2">
          <section className="flex flex-col gap-4">
            <h2 className="flex items-center gap-2 text-4xl"><Heart className="size-7 fill-moo-pink text-moo-pink" /> Most-loved moos</h2>
            {data.topPosts.length === 0 && <p className="text-muted-foreground">No posts in this season.</p>}
            {data.topPosts.map((post, i) => (
              <motion.div key={post._id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                <Card className="flex gap-3 p-4">
                  <span className="font-display text-3xl text-muted-foreground">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <CowAvatar name={post.author.persona} className="size-8" />
                      <span className="font-bold">{post.author.persona}</span>
                      {i === 0 && <Crown className="size-4 text-moo-bell" />}
                    </div>
                    <p className="mt-2 break-words">{post.body}</p>
                    <p className="mt-2 text-sm font-bold"><Heart className="mr-1 inline size-3.5 fill-current" />{post.likes} likes</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="flex items-center gap-2 text-4xl"><Users className="size-7 text-moo-grass" /> Lead cows</h2>
            {data.topCows.length === 0 && <p className="text-muted-foreground">Nobody followed anyone this season.</p>}
            {data.topCows.map((cow, i) => (
              <motion.div key={cow._id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                <Card className="flex items-center gap-3 p-4">
                  <span className="font-display text-3xl text-muted-foreground">{i + 1}</span>
                  <CowAvatar name={cow.persona} />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">{cow.persona}</p>
                    <p className="text-xs text-muted-foreground">of {cow.pasture}</p>
                  </div>
                  <span className="font-bold tabular-nums">{cow.followers} followers</span>
                </Card>
              </motion.div>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}
