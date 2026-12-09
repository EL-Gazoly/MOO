"use client";

import { useState } from "react";
import { usePaginatedQuery } from "convex/react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import { CowFace } from "@/components/cow-face";
import { PostCard } from "@/components/feed/post-card";
import { useNow } from "@/hooks/use-now";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const scopes = [
  { id: "all", label: "The herd" },
  { id: "following", label: "Following" },
] as const;

export function FeedList() {
  const [scope, setScope] = useState<(typeof scopes)[number]["id"]>("all");
  const { revealed } = useReveal();
  const now = useNow(30_000);
  const { results, status, loadMore } = usePaginatedQuery(api.posts.feed, { scope, revealHint: revealed }, { initialNumItems: 12 });

  return (
    <section className="flex flex-col gap-4">
      <LayoutGroup id="feed-scope">
        <div className="inline-flex self-start rounded-full border bg-card p-1">
          {scopes.map((s) => (
            <button key={s.id} onClick={() => setScope(s.id)} className={cn("relative rounded-full px-4 py-1.5 text-sm font-bold transition-colors", scope === s.id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
              {scope === s.id && <motion.span layoutId="scope-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{s.label}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>

      {status === "LoadingFirstPage" && (
        <div className="flex flex-col gap-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      )}

      {status !== "LoadingFirstPage" && results.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed py-16 text-center">
          <CowFace className="size-16" />
          <p className="font-display text-3xl">{scope === "following" ? "No cows followed yet" : "It's quiet in the pasture"}</p>
          <p className="text-sm text-muted-foreground">{scope === "following" ? "Follow a cow from the herd feed to see their posts here." : "Be the first to moo this season!"}</p>
        </div>
      )}

      <div className="flex flex-col gap-4">
        <AnimatePresence initial={false} mode="popLayout">
          {results.map((post) => (
            <PostCard key={post._id} post={post} now={now} />
          ))}
        </AnimatePresence>
      </div>

      {status === "CanLoadMore" && (
        <Button variant="outline" className="self-center" onClick={() => loadMore(12)}>
          Load more
        </Button>
      )}
      {status === "LoadingMore" && <Skeleton className="h-24" />}
    </section>
  );
}
