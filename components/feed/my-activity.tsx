"use client";

import { useMutation, useQuery } from "convex/react";
import { AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { CowAvatar } from "@/components/cow-avatar";
import { PostCard } from "@/components/feed/post-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import { useNow } from "@/hooks/use-now";
import { useReveal } from "@/hooks/use-reveal";
import { errorMessage } from "@/lib/errors";

export function MyActivity() {
  const { revealed } = useReveal();
  const now = useNow(30_000);
  const posts = useQuery(api.posts.mine, { revealHint: revealed });
  const following = useQuery(api.follows.following);
  const unfollow = useMutation(api.follows.toggle);

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-4">
        <h2 className="text-4xl">Your moos</h2>
        {posts === undefined && <Skeleton className="h-28" />}
        {posts?.length === 0 && <p className="rounded-3xl border border-dashed py-10 text-center text-muted-foreground">You haven&apos;t mooed this season yet.</p>}
        <AnimatePresence initial={false} mode="popLayout">
          {posts?.map((post) => <PostCard key={post._id} post={post} now={now} />)}
        </AnimatePresence>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-4xl">Cows you follow</h2>
        {following === undefined && <Skeleton className="h-20" />}
        {following?.length === 0 && <p className="rounded-3xl border border-dashed py-10 text-center text-muted-foreground">Nobody yet. Find cows worth following in the herd feed.</p>}
        <div className="grid gap-3 sm:grid-cols-2">
          {following?.map((cow) => (
            <Card key={cow._id} className="flex items-center gap-3 p-3">
              <CowAvatar name={cow.persona} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{cow.persona}</p>
                <p className="truncate text-xs text-muted-foreground">{cow.pasture}</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={async () => {
                  try {
                    await unfollow({ userId: cow._id });
                  } catch (error) {
                    toast.error(errorMessage(error));
                  }
                }}
              >
                Unfollow
              </Button>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
