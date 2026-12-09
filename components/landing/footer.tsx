import Link from "next/link";
import { Logo } from "@/components/logo";
import { ContactForm } from "@/components/landing/contact";

export function Footer() {
  return (
    <footer className="mt-12 border-t bg-muted/60">
      <div className="container grid gap-10 py-14 md:grid-cols-[1fr_auto_auto] md:items-start">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">Social media without the stress. Built with Next.js, Convex and Clerk.</p>
          <p className="text-sm text-muted-foreground">&copy; {new Date().getUTCFullYear()} MOO. Moo responsibly.</p>
        </div>
        <nav className="flex flex-col gap-2 text-sm font-bold">
          <Link href="/#how" className="hover:underline">How it works</Link>
          <Link href="/#features" className="hover:underline">Features</Link>
          <Link href="/hall-of-fame" className="hover:underline">Hall of Fame</Link>
          <Link href="/sign-up" className="hover:underline">Join MOO</Link>
        </nav>
        <div className="flex flex-col gap-3">
          <span className="font-display text-2xl">Get in touch</span>
          <ContactForm />
        </div>
      </div>
    </footer>
  );
}
