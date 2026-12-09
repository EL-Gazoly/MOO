import { CowFace } from "@/components/cow-face";

export function SetupNotice({ missing }: { missing: string[] }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-6 px-6 text-center">
      <CowFace className="size-24" />
      <h1 className="font-display text-5xl">Almost there!</h1>
      <p className="text-muted-foreground">
        MOO needs a few keys before the herd can gather. Add these to <code className="rounded bg-muted px-1.5 py-0.5">.env.local</code>, then restart{" "}
        <code className="rounded bg-muted px-1.5 py-0.5">npm run dev</code>:
      </p>
      <ul className="w-full rounded-2xl border bg-card p-4 text-left font-mono text-sm">
        {missing.map((key) => (
          <li key={key}>{key}</li>
        ))}
      </ul>
      <p className="text-sm text-muted-foreground">Full walkthrough in the README → “Getting started”.</p>
    </main>
  );
}
