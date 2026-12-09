/** Which required environment variables are missing? Drives the friendly setup screen. */
export function missingEnv(): string[] {
  const required: Record<string, string | undefined> = {
    NEXT_PUBLIC_CONVEX_URL: process.env.NEXT_PUBLIC_CONVEX_URL,
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
    CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY,
  };
  return Object.entries(required)
    .filter(([, value]) => !value)
    .map(([key]) => key);
}
