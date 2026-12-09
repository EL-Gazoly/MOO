import type { Metadata } from "next";
import { Leaderboard } from "@/components/leaderboard";

export const metadata: Metadata = { title: "Hall of Fame" };

export default function HallOfFamePage() {
  return (
    <main className="container py-10">
      <div className="mb-8">
        <h1 className="text-6xl">Hall of Fame</h1>
        <p className="mt-2 text-muted-foreground">The herd&apos;s favourite moos and most-followed cows, revealed at last.</p>
      </div>
      <Leaderboard />
    </main>
  );
}
