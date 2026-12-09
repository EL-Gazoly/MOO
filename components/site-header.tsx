"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { AuthLoading, Authenticated, Unauthenticated } from "convex/react";
import { motion } from "framer-motion";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const appLinks = [
  { href: "/feed", label: "Feed" },
  { href: "/hall-of-fame", label: "Hall of Fame" },
  { href: "/profile", label: "My cow" },
];

const marketingLinks = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/hall-of-fame", label: "Hall of Fame" },
];

function NavLinks({ links }: { links: { href: string; label: string }[] }) {
  const pathname = usePathname();
  return (
    <nav className="hidden items-center gap-1 md:flex">
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "relative rounded-full px-4 py-2 text-sm font-bold text-muted-foreground transition-colors hover:text-foreground",
              active && "text-foreground",
            )}
          >
            {active && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-muted" />}
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Logo />
        <AuthLoading>
          <Skeleton className="hidden h-9 w-64 md:block" />
        </AuthLoading>
        <Authenticated>
          <NavLinks links={appLinks} />
        </Authenticated>
        <Unauthenticated>
          <NavLinks links={marketingLinks} />
        </Unauthenticated>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <AuthLoading>
            <Skeleton className="size-9 rounded-full" />
          </AuthLoading>
          <Authenticated>
            <UserButton />
          </Authenticated>
          <Unauthenticated>
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link href="/sign-in">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/sign-up">Join the herd</Link>
            </Button>
          </Unauthenticated>
        </div>
      </div>
    </header>
  );
}
