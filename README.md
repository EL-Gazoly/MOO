<div align="center">

<img src="assets/cow/index.svg" alt="MOO mascot: a cow typing on a laptop" width="320" />

# MOO 🐄

### Social media without the stress.
**No usernames. No follower counts. One big year-end reveal.**

[![Next.js](https://img.shields.io/badge/Next.js_15-000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Convex](https://img.shields.io/badge/Convex-EE342F?logo=convex&logoColor=white)](https://convex.dev)
[![Clerk](https://img.shields.io/badge/Clerk-6C47FF?logo=clerk&logoColor=white)](https://clerk.com)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000?logo=shadcnui&logoColor=white)](https://ui.shadcn.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion)

</div>

---

## 💡 The idea

Social platforms turn self-expression into a scoreboard. **MOO removes the scoreboard.**

You sign up and are handed a random cow persona (*"Sleepy Heifer of Clover Hill"*). You post, like and follow, but **nobody can see any numbers, including you.** When Reveal Week arrives, every like and follower count flips public at the same moment, a Hall of Fame crowns the herd's favourites, and a brand-new season begins on January 1st.

It is a small product with a deliberately interesting constraint: *how do you build a real-time social network where the most important data is something the API must refuse to give you?*

## ✨ Highlights

| | |
|---|---|
| 🙈 **Server-enforced privacy** | Like and follower counts are stored but **masked by the Convex backend** until the reveal. They are absent from the payload, not hidden with CSS, so there is nothing to scrape in the network tab. |
| ⚡ **Real-time by default** | Posts, likes and follows sync instantly across devices via Convex's reactive queries, with cursor-based pagination on the feed. |
| 🔐 **Anonymous, yet authenticated** | Clerk handles auth; the app maps each identity to a random persona and never exposes the underlying account to other users. |
| 🌱 **Seasonal resets, zero migrations** | Every social record is scoped to a *season* (the UTC year). New year → clean slate. Past seasons live on in the Hall of Fame. |
| 🎨 **Polished, accessible UI** | shadcn/ui primitives, Framer Motion micro-interactions (flip-clock countdown, spring-loaded cards, animated like), dark mode, `prefers-reduced-motion` respected. |
| 🧪 **Verified** | Strict TypeScript end to end, ESLint, Vitest unit tests for the domain logic, and a CI pipeline that type-checks, lints, tests and builds on every push. |

## 🧱 Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15** (App Router) + **React 19** | Server components for the shell, client components only where interactivity lives |
| Backend & DB | **Convex** | Typed, transactional, reactive database + serverless functions in one place |
| Auth | **Clerk** | Production-grade sign-in with a first-class Convex integration |
| UI | **shadcn/ui** + **Tailwind CSS** + Radix | Accessible primitives I own and can restyle |
| Motion | **Framer Motion** | Layout animations and springs |
| Quality | TypeScript (strict), ESLint, Vitest, GitHub Actions | Fast feedback, no regressions |

## 🏗️ Architecture

```mermaid
flowchart LR
  subgraph Browser
    UI["Next.js UI<br/>shadcn + Framer Motion"]
  end
  UI -- "sign-in / JWT" --> Clerk
  UI -- "reactive queries & mutations<br/>(JWT attached)" --> Convex
  Clerk -. "issuer trusted via<br/>convex/auth.config.ts" .-> Convex
  subgraph Convex
    F["Functions<br/>posts · likes · follows · reveal"]
    D[("Tables<br/>users · posts · likes<br/>follows · messages")]
    F --> D
  end
```

### Key design decisions

1. **Count masking happens in the query layer.** `posts.feed` returns `likes: number | null`; it is `null` until `Date.now() >= revealAt` on the *server clock*. The same rule gates follower totals and the leaderboard, so a modified client gains nothing.
2. **Convex queries don't re-run just because time passed.** When the client countdown hits zero it flips a `revealHint` argument. That busts the subscription cache so the server re-evaluates against its own clock, and counts appear live for everyone, without a deploy or cron job. The hint is never trusted; it only triggers a re-run.
3. **Seasons instead of deletes.** Posts and follows carry a `season`. The "restart" is just the year rolling over, which is idempotent and loses no data, so the Hall of Fame for past seasons is a plain query.
4. **Denormalised like counts, transactional writes.** `likes.toggle` updates the like row and `post.likeCount` in one Convex mutation, so counts can't drift under concurrency, and the leaderboard reads from an index (`by_season_likes`) instead of scanning.
5. **Abuse protection where it matters.** Input is validated server-side (length, email shape), posting is rate-limited per user, and users can only delete their own posts.
6. **Fails helpfully.** If keys are missing, the app renders a setup screen listing exactly which ones, rather than crashing.

### Data model

```
users    tokenIdentifier · persona · pasture · tint              (Clerk identity never leaves the server)
posts    authorId · body · season · likeCount                    idx: by_season, by_author, by_season_likes
likes    postId · userId                                          idx: by_post_user
follows  followerId · followeeId · season                         idx: by_pair, by_follower, by_season
messages email · message                                          (landing-page contact form)
```

## 📁 Project structure

```
app/                 Next.js routes: landing, (app)/feed, (app)/profile, hall-of-fame, sign-in/up
components/          UI: ui/ (shadcn), landing/, feed/, cow-face (mascot + avatars), countdown
convex/              Backend: schema, queries, mutations, lib/ (pure persona + reveal logic)
hooks/ lib/          Client hooks (useReveal, useNow) and helpers
tests/               Vitest unit tests for the pure domain logic
middleware.ts        Clerk route protection for /feed and /profile
```

## 🚀 Getting started

**Prerequisites:** Node 20+ and free accounts on [Convex](https://convex.dev) and [Clerk](https://clerk.com).

```bash
git clone <this-repo> && cd MOO-next
npm install
cp .env.example .env.local   # already created if you're reading this locally
```

**1. Convex.** Run the dev server once; it signs you in, creates a deployment, and writes `CONVEX_DEPLOYMENT` and `NEXT_PUBLIC_CONVEX_URL` to `.env.local`:

```bash
npx convex dev
```

**2. Clerk.**
- Create an application at [dashboard.clerk.com](https://dashboard.clerk.com).
- Copy the **Publishable key** and **Secret key** into `.env.local` (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`).
- Enable the **Convex** integration (*Configure → Integrations → Convex*), or create a JWT template named `convex`.
- Copy your Clerk **Frontend API URL** (e.g. `https://your-app.clerk.accounts.dev`).

**3. Connect them.** In the Convex dashboard, open *Settings → Environment Variables* and add:

| Variable | Value |
|---|---|
| `CLERK_JWT_ISSUER_DOMAIN` | your Clerk Frontend API URL |
| `REVEAL_AT` *(optional)* | ISO date to trigger the reveal early, e.g. `2026-06-01T00:00:00Z`, handy for demos |

**4. Run the app** (keep `npx convex dev` running in a second terminal):

```bash
npm run dev      # http://localhost:3000
```

> 💡 **Demo tip:** set `REVEAL_AT` to a moment a couple of minutes from now and watch every count unlock live across browser tabs.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start Next.js |
| `npm run convex:dev` | Start Convex (watches `convex/`, regenerates types) |
| `npm run seed` | Fill the database with 12 demo cows, 20 posts, likes and follows (`seed:clear` removes them) |
| `npm run typecheck` | Strict TypeScript check |
| `npm run lint` | ESLint |
| `npm test` | Vitest unit tests |
| `npm run build` | Production build |

### Deploy

1. `npx convex deploy` creates the production backend. Set `CLERK_JWT_ISSUER_DOMAIN` on the *production* deployment.
2. Import the repo into [Vercel](https://vercel.com) and add the `.env.local` variables (use your **production** Clerk keys and the production `NEXT_PUBLIC_CONVEX_URL`).
3. Use `npx convex deploy --cmd "npm run build"` as the Vercel build command to ship backend and frontend together.

## 🗺️ Roadmap

- [ ] Replies and reposts
- [ ] Report / moderation queue
- [ ] Convex aggregate component for O(log n) leaderboards at scale
- [ ] Web push when Reveal Week begins
- [ ] Playwright end-to-end tests

## 👤 About

Designed and built end to end (product idea, data model, backend, auth, UI, CI) by **El-Gazoly**. The cow theme is intentional. 🐄

<sub>Built with Next.js, Convex, Clerk, shadcn/ui and Framer Motion.</sub>
