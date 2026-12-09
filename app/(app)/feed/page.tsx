import type { Metadata } from "next";
import { Composer } from "@/components/feed/composer";
import { FeedList } from "@/components/feed/feed-list";
import { IdentityCard } from "@/components/feed/identity-card";
import { RevealCard } from "@/components/feed/reveal-card";

export const metadata: Metadata = { title: "Feed" };

export default function FeedPage() {
  return (
    <main className="container grid gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="flex flex-col gap-5">
        <Composer />
        <FeedList />
      </div>
      <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
        <IdentityCard />
        <RevealCard />
      </aside>
    </main>
  );
}
