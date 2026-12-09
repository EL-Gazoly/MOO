"use client";

import { useQuery } from "convex/react";
import { Lock } from "lucide-react";
import { CowAvatar } from "@/components/cow-avatar";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";

function Stat({ label, value }: { label: string; value: number | null }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-2xl bg-muted/60 px-3 py-4">
      <span className="font-display text-2xl tabular-nums">
        {value === null ? (
          <span className="inline-flex items-center gap-1 text-muted-foreground" title="Hidden until the reveal">
            <Lock className="size-3.5" />???
          </span>
        ) : (
          value
        )}
      </span>
      <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  );
}

export function IdentityCard({ large }: { large?: boolean }) {
  const me = useQuery(api.users.me);
  if (!me) return <Skeleton className="h-52" />;
  return (
    <Card className="flex flex-col items-center gap-6 p-7 text-center">
      <CowAvatar name={me.persona} className={large ? "size-28" : "size-20"} />
      <div className="flex flex-col gap-1.5">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">You are</p>
        <h2 className="text-4xl leading-none">{me.persona}</h2>
        <p className="text-sm text-muted-foreground">of {me.pasture}</p>
      </div>
      <div className="grid w-full grid-cols-2 gap-3">
        <Stat label="Posts" value={me.postCount} />
        <Stat label="Following" value={me.followingCount} />
        <Stat label="Followers" value={me.followers} />
        <Stat label="Likes" value={me.likesReceived} />
      </div>
    </Card>
  );
}
