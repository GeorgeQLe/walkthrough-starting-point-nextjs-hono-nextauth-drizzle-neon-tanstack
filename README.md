# Next.js + Hono + NextAuth + Drizzle + Neon + TanStack Query Starter

A modern, type-safe full-stack starter using **Hono** for the API layer - built as an educational walkthrough.

## Learning Through Git History

**This repository is designed to teach.** Each commit explains:

- **WHY** - The reasoning behind decisions
- **WHAT** - What the code does
- **WALKTHROUGH** - Deeper explanations and comparisons

```bash
git log --oneline --reverse  # See all steps
git show <commit-hash>        # View step details
git diff HEAD~1              # Compare with previous
```

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [Next.js 15](https://nextjs.org/) | React framework with App Router |
| [Hono](https://hono.dev/) | **Lightweight, edge-ready API framework** |
| [NextAuth v5](https://authjs.dev/) | Authentication |
| [Drizzle ORM](https://orm.drizzle.team/) | Type-safe database access |
| [Neon](https://neon.tech/) | Serverless Postgres |
| [TanStack Query](https://tanstack.com/query) | Data fetching and caching |

## Hono vs tRPC - Deep Dive

### Architecture Comparison

| Aspect | Hono | tRPC |
|--------|------|------|
| Style | REST (HTTP methods) | RPC (procedures) |
| Type safety | Manual or hono/client | Automatic inference |
| Bundle size | ~14kb | ~50kb |
| Edge support | Native | Via adapters |
| Public API | Natural fit | Requires adapter |

### Server-Side Code

```typescript
// tRPC - Procedure-based
const userRouter = router({
  getMe: protectedProcedure
    .query(async ({ ctx }) => {
      // ctx has typed session
      return ctx.db.query.users.findFirst(...)
    })
})

// Hono - Route-based
app.get("/user/me", async (c) => {
  const session = c.get("session")
  // Manual auth check
  if (!session) return c.json({ error: "Unauthorized" }, 401)
  return c.json(await db.query.users.findFirst(...))
})
```

### Client-Side Code

```typescript
// tRPC - Generated hooks
const { data, isLoading } = api.user.getMe.useQuery()

// Hono - Standard TanStack Query
const { data, isLoading } = useQuery({
  queryKey: ["user", "me"],
  queryFn: () => fetch("/api/user/me").then(r => r.json()),
})
```

### Provider Setup

```typescript
// tRPC - 3 providers
<SessionProvider>
  <QueryClientProvider>
    <api.Provider>
      {children}
    </api.Provider>
  </QueryClientProvider>
</SessionProvider>

// Hono - 2 providers (simpler!)
<SessionProvider>
  <QueryClientProvider>
    {children}
  </QueryClientProvider>
</SessionProvider>
```

## Getting Started

### Prerequisites

- Node.js 18+
- [Neon](https://neon.tech/) database
- OAuth credentials (Google, GitHub)

### Installation

```bash
git clone https://github.com/GeorgeQLe/walkthrough-starting-point-nextjs-hono-nextauth-drizzle-neon-tanstack.git
cd walkthrough-starting-point-nextjs-hono-nextauth-drizzle-neon-tanstack
npm install
cp .env.example .env.local
# Edit .env.local with your credentials
npm run db:push
npm run dev
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── [[...route]]/      # Hono catch-all
│   │   └── auth/[...nextauth]/ # NextAuth
│   ├── login/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── header.tsx
│   └── providers.tsx
└── lib/
    ├── api/client.ts          # Typed fetch wrapper
    └── db/
```

## Walkthrough Steps

| Step | What You'll Learn |
|------|-------------------|
| 1 | Environment variables (same as tRPC!) |
| 2 | Next.js scaffold (same as tRPC!) |
| 3 | Dependencies (Hono instead of @trpc/*) |
| 4 | Database schema (same as tRPC!) |
| 5 | NextAuth config (same as tRPC!) |
| 6 | **Hono API routes** (THE key difference) |
| 7 | Providers (simpler than tRPC) |
| 8 | Login page (same as tRPC!) |
| 9 | Home page (different client patterns) |
| 10 | Documentation |

## When to Choose Hono

**Choose Hono when:**
- Building a public API (REST is expected)
- Deploying to edge/serverless (smaller bundle)
- Team knows REST patterns
- You want explicit control

**Choose tRPC when:**
- Frontend/backend tightly coupled
- Team values automatic type inference
- No public API needed
- Rapid prototyping

## License

MIT
