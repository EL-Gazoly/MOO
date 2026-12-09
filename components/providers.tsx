"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ convexUrl, children }: { convexUrl: string; children: React.ReactNode }) {
  const [convex] = useState(() => new ConvexReactClient(convexUrl));
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        <MotionConfig reducedMotion="user">
          {children}
          <Toaster position="bottom-right" />
        </MotionConfig>
      </ConvexProviderWithClerk>
    </ThemeProvider>
  );
}
