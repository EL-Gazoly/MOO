"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";

export function Toaster(props: React.ComponentProps<typeof Sonner>) {
  const { resolvedTheme } = useTheme();
  return (
    <Sonner
      theme={(resolvedTheme as "light" | "dark" | undefined) ?? "system"}
      toastOptions={{
        classNames: {
          toast: "group rounded-2xl border bg-card text-card-foreground shadow-soft font-sans",
          description: "text-muted-foreground",
        },
      }}
      {...props}
    />
  );
}
