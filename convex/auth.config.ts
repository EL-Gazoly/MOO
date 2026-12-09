// Tells Convex to trust JWTs issued by Clerk.
// Set CLERK_JWT_ISSUER_DOMAIN in the Convex dashboard (Settings → Environment Variables).
const authConfig = {
  providers: [
    {
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN,
      applicationID: "convex",
    },
  ],
};

export default authConfig;
