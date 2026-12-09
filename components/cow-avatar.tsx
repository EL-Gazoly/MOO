"use client";

import { Blobatar } from "@blobatar/react";
import { cn } from "@/lib/utils";

/** A cow's face. The same persona always renders the same blobatar. */
export function CowAvatar({ name, className }: { name?: string; className?: string }) {
  if (!name) {
    return <span aria-hidden className={cn("block size-11 shrink-0 rounded-full bg-muted", className)} />;
  }
  return <Blobatar name={name} alt="" className={cn("block size-11 shrink-0", className)} />;
}
