import Link from "next/link";
import { CowFace } from "@/components/cow-face";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="container flex min-h-[70vh] flex-col items-center justify-center gap-5 text-center">
      <CowFace className="size-24" />
      <h1 className="font-display text-6xl">This pasture is empty</h1>
      <p className="text-muted-foreground">The page you&apos;re looking for wandered off.</p>
      <Button asChild size="lg">
        <Link href="/">Back to the barn</Link>
      </Button>
    </main>
  );
}
