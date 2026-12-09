"use client";

import Link from "next/link";
import { PartyPopper } from "lucide-react";
import { CountdownTiles } from "@/components/countdown";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useReveal } from "@/hooks/use-reveal";

export function RevealCard() {
  const { now, revealAt, revealed } = useReveal();
  return (
    <Card className="flex flex-col items-center gap-6 p-7 text-center">
      <h3 className="text-2xl">{revealed ? "Counts are live!" : "Reveal countdown"}</h3>
      {revealed ? (
        <Button asChild variant="pink">
          <Link href="/hall-of-fame">
            <PartyPopper /> Hall of Fame
          </Link>
        </Button>
      ) : (
        <CountdownTiles now={now} revealAt={revealAt} compact />
      )}
    </Card>
  );
}
