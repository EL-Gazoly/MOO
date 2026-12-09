import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <main className="relative isolate flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-12 cow-print">
      <SignIn fallbackRedirectUrl="/feed" />
    </main>
  );
}
