import Link from "next/link";
import { CowFace } from "@/components/cow-face";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-2.5", className)} aria-label="MOO home">
      <span className="flex size-10 items-center justify-center rounded-2xl border bg-white shadow-sm transition-transform group-hover:-rotate-6">
        <CowFace className="size-8" />
      </span>
      <span className="font-display text-3xl leading-none tracking-wide">MOO</span>
    </Link>
  );
}
