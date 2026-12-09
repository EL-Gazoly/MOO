import type { Metadata } from "next";
import { IdentityCard } from "@/components/feed/identity-card";
import { MyActivity } from "@/components/feed/my-activity";

export const metadata: Metadata = { title: "My cow" };

export default function ProfilePage() {
  return (
    <main className="container grid gap-8 py-8 lg:grid-cols-[20rem_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <IdentityCard large />
      </aside>
      <MyActivity />
    </main>
  );
}
