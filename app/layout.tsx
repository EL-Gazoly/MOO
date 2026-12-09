import type { Metadata, Viewport } from "next";
import { Nunito, Ranchers } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/providers";
import { SetupNotice } from "@/components/setup-notice";
import { SiteHeader } from "@/components/site-header";
import { missingEnv } from "@/lib/env";
import "./globals.css";

const display = Ranchers({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const sans = Nunito({ subsets: ["latin"], variable: "--font-sans" });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "MOO — stress-free social media", template: "%s · MOO" },
  description:
    "MOO is the social app with no usernames and no numbers. Post, like and follow freely, then watch every count get revealed at year end.",
  openGraph: {
    title: "MOO — stress-free social media",
    description: "No usernames. No follower counts. One big year-end reveal.",
    type: "website",
    siteName: "MOO",
  },
  twitter: { card: "summary_large_image", title: "MOO — stress-free social media", description: "No usernames. No follower counts. One big year-end reveal." },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F0" },
    { media: "(prefers-color-scheme: dark)", color: "#141414" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const missing = missingEnv();
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable}`}>
      <body>
        {missing.length > 0 ? (
          <SetupNotice missing={missing} />
        ) : (
          <ClerkProvider
            appearance={{
              variables: {
                colorPrimary: "#1E1E1E",
                borderRadius: "0.9rem",
                fontFamily: "var(--font-sans), system-ui, sans-serif",
              },
            }}
          >
            <Providers convexUrl={process.env.NEXT_PUBLIC_CONVEX_URL!}>
              <SiteHeader />
              {children}
            </Providers>
          </ClerkProvider>
        )}
        <Analytics />
      </body>
    </html>
  );
}
