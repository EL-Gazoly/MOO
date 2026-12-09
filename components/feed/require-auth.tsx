"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AuthLoading, Authenticated, Unauthenticated, useConvexAuth, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

/** Creates the viewer's cow persona the first time they land here. */
function EnsureUser() {
  const { isAuthenticated } = useConvexAuth();
  const ensure = useMutation(api.users.ensure);
  useEffect(() => {
    if (isAuthenticated) void ensure();
  }, [isAuthenticated, ensure]);
  return null;
}

export function RequireAuth({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AuthLoading>
        <div className="container grid gap-6 py-10 lg:grid-cols-[1fr_20rem]">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </AuthLoading>
      <Unauthenticated>
        <div className="container flex flex-col items-center gap-4 py-24 text-center">
          <h1 className="text-5xl">Hold your horses</h1>
          <p className="text-muted-foreground">Sign in to join the herd.</p>
          <Button asChild size="lg">
            <Link href="/sign-in">Sign in</Link>
          </Button>
        </div>
      </Unauthenticated>
      <Authenticated>
        <EnsureUser />
        {children}
      </Authenticated>
    </>
  );
}
