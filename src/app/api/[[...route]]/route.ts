/**
 * HONO API ROUTES - REST-style API with Type Safety
 *
 * WHY: Create a type-safe API layer using Hono.
 *
 * WHAT: Central API handler for all non-auth routes.
 *
 * HONO VS TRPC:
 *   tRPC: RPC-style, automatic type inference, procedure-based
 *   Hono: REST-style, explicit routes, HTTP method-based
 *
 *   tRPC example:
 *     const userRouter = router({
 *       getMe: protectedProcedure.query(async ({ ctx }) => {
 *         return ctx.db.query.users.findFirst(...)
 *       })
 *     })
 *     // Client: api.user.getMe.useQuery()
 *
 *   Hono example:
 *     app.get("/user/me", async (c) => {
 *       return c.json(await db.query.users.findFirst(...))
 *     })
 *     // Client: fetch("/api/user/me")
 *
 * FUTURE: Add more routes, middleware, OpenAPI docs.
 */

import { Hono } from "hono";
import { handle } from "hono/vercel";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

// Create Hono app with base path
const app = new Hono().basePath("/api");

// =============================================================================
// MIDDLEWARE - Add auth to context
// =============================================================================

/**
 * Auth Middleware
 *
 * WHY: Make session available to all routes.
 *
 * WHAT: Calls NextAuth's auth() and adds to context.
 */
app.use("*", async (c, next) => {
  const session = await auth();
  c.set("session", session);
  await next();
});

// =============================================================================
// PUBLIC ROUTES
// =============================================================================

/**
 * Health Check
 *
 * WHY: Verify API is running.
 *
 * WHAT: Returns status and timestamp.
 */
app.get("/health", (c) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    message: "Hono API is working!",
  });
});

// =============================================================================
// USER ROUTES
// =============================================================================

/**
 * Get Current User
 *
 * WHY: Return authenticated user's data.
 *
 * WHAT: Fetches user from database using session.
 *
 * HONO PATTERN:
 *   Unlike tRPC's protectedProcedure, we manually check auth.
 *   This gives more control but requires explicit guards.
 */
app.get("/user/me", async (c) => {
  const session = c.get("session");

  // Manual auth check (tRPC does this in protectedProcedure)
  if (!session?.user?.id) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  // Fetch user from database
  const user = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
  });

  if (!user) {
    return c.json({ error: "User not found" }, 404);
  }

  return c.json({
    id: user.id,
    name: user.name,
    email: user.email,
    image: user.image,
  });
});

// =============================================================================
// EXPORT HANDLERS
// =============================================================================

/**
 * Export for Next.js App Router
 *
 * WHY: Next.js needs named exports for HTTP methods.
 *
 * WHAT: handle() adapts Hono for Vercel/Next.js.
 */
export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
export const PATCH = handle(app);

// Export app type for client type safety
export type AppType = typeof app;
