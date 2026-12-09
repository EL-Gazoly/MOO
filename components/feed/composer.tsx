"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { CowAvatar } from "@/components/cow-avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/convex/_generated/api";
import { errorMessage } from "@/lib/errors";
import { cn } from "@/lib/utils";

const MAX = 280;

export function Composer() {
  const me = useQuery(api.users.me);
  const create = useMutation(api.posts.create);
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const left = MAX - body.length;

  async function submit() {
    if (busy || body.trim().length === 0 || left < 0) return;
    setBusy(true);
    try {
      await create({ body });
      setBody("");
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className="flex gap-3 p-4">
      <CowAvatar name={me?.persona} />
      <div className="flex flex-1 flex-col gap-3">
        <Textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") void submit();
          }}
          placeholder={me ? `What's on your mind, ${me.persona}?` : "What's on your mind?"}
          aria-label="New post"
          className="min-h-[84px] resize-none border-0 bg-transparent px-0 py-1 shadow-none focus-visible:ring-0"
        />
        <div className="flex items-center justify-between">
          <span className={cn("text-xs font-bold tabular-nums text-muted-foreground", left < 20 && "text-amber-600", left < 0 && "text-destructive")}>{left}</span>
          <Button onClick={submit} disabled={busy || body.trim().length === 0 || left < 0} variant="pink">
            <Send /> Moo
          </Button>
        </div>
      </div>
    </Card>
  );
}
