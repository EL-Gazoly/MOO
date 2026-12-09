"use client";

import { useMutation } from "convex/react";
import type { FunctionReturnType } from "convex/server";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Lock, Trash2, UserCheck, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { CowAvatar } from "@/components/cow-avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { api } from "@/convex/_generated/api";
import { errorMessage } from "@/lib/errors";
import { timeAgo } from "@/lib/time";
import { cn } from "@/lib/utils";

export type Post = FunctionReturnType<typeof api.posts.mine>[number];

export function PostCard({ post, now }: { post: Post; now: number | null }) {
  const like = useMutation(api.likes.toggle);
  const follow = useMutation(api.follows.toggle);
  const remove = useMutation(api.posts.remove);

  const run = async (fn: () => Promise<unknown>) => {
    try {
      await fn();
    } catch (error) {
      toast.error(errorMessage(error));
    }
  };

  return (
    <motion.div layout initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}>
      <Card className="p-4 sm:p-5">
        <div className="flex gap-3">
          <CowAvatar name={post.author.persona} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-bold">{post.author.persona}</span>
              {post.isMine && <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-bold">you</span>}
              <span className="text-xs text-muted-foreground">
                {post.author.pasture}
                {now !== null && <> · {timeAgo(post.createdAt, now)}</>}
              </span>
            </div>
            <p className="mt-1.5 whitespace-pre-wrap break-words text-[15px] leading-relaxed">{post.body}</p>

            <div className="mt-4 flex items-center gap-1.5">
              <Button variant="ghost" size="sm" onClick={() => run(() => like({ postId: post._id }))} aria-pressed={post.liked} aria-label={post.liked ? "Unlike" : "Like"} className={cn("gap-1.5", post.liked && "text-[hsl(350_70%_50%)]")}>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={String(post.liked)} initial={{ scale: 0.4 }} animate={{ scale: [0.4, 1.35, 1] }} transition={{ duration: 0.35 }} className="inline-flex">
                    <Heart className={cn(post.liked && "fill-current")} />
                  </motion.span>
                </AnimatePresence>
                {post.likes === null ? (
                  <span className="inline-flex items-center gap-1 text-muted-foreground" title="Hidden until the reveal">
                    <Lock className="size-3" /> ???
                  </span>
                ) : (
                  <span className="tabular-nums">{post.likes}</span>
                )}
              </Button>

              {!post.isMine && (
                <Button variant={post.following ? "secondary" : "ghost"} size="sm" onClick={() => run(() => follow({ userId: post.author._id }))}>
                  {post.following ? <UserCheck /> : <UserPlus />}
                  {post.following ? "Following" : "Follow"}
                </Button>
              )}
              {post.isMine && (
                <Button variant="ghost" size="sm" className="ml-auto text-muted-foreground hover:text-destructive" onClick={() => run(() => remove({ postId: post._id }))} aria-label="Delete post">
                  <Trash2 />
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
