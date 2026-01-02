/**
 * HOME CONTENT - Client-side Data Fetching with Hono
 *
 * WHY: Demonstrate how to fetch data from Hono API.
 *
 * WHAT: Client component using TanStack Query with fetch.
 *
 * HONO VS TRPC:
 *   tRPC: api.user.getMe.useQuery()
 *   Hono: useQuery({ queryFn: () => api.user.me() })
 *
 *   Key differences:
 *   - tRPC: Hooks generated from router
 *   - Hono: Standard TanStack Query with fetch
 *   - tRPC: Automatic cache keys
 *   - Hono: Manual query keys
 */

"use client";

import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

export function HomeContent() {
  const { data: session } = useSession();

  /**
   * Fetch user data via Hono API
   *
   * HONO VS TRPC:
   *   tRPC:
   *     const { data: user } = api.user.getMe.useQuery();
   *
   *   Hono:
   *     const { data: user } = useQuery({
   *       queryKey: ["user", "me"],
   *       queryFn: () => api.user.me(),
   *     });
   *
   *   Manual query keys give more control but require consistency.
   */
  const { data: user, isLoading } = useQuery({
    queryKey: ["user", "me"],
    queryFn: () => api.user.me(),
    enabled: !!session,
  });

  /**
   * Fetch health check
   */
  const { data: health } = useQuery({
    queryKey: ["health"],
    queryFn: () => api.health(),
  });

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Client-Side Demo</h2>
        <p className="text-muted-foreground">
          Data fetched using TanStack Query with Hono API.
        </p>
      </div>

      {/* Health Check */}
      {health && (
        <div className="rounded-lg border bg-card p-6">
          <h3 className="mb-4 font-semibold">API Health Check</h3>
          <pre className="overflow-x-auto rounded bg-muted p-4 text-sm">
            {JSON.stringify(health, null, 2)}
          </pre>
        </div>
      )}

      {/* User Data */}
      {session ? (
        <div className="rounded-lg border bg-card p-6">
          <h3 className="mb-4 font-semibold">Your User Data (via Hono API)</h3>
          {isLoading ? (
            <div className="space-y-2">
              <div className="h-4 w-32 animate-pulse rounded bg-muted" />
              <div className="h-4 w-48 animate-pulse rounded bg-muted" />
            </div>
          ) : user ? (
            <dl className="space-y-2">
              <div>
                <dt className="text-sm font-medium text-muted-foreground">ID</dt>
                <dd className="font-mono text-sm">{user.id}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Name</dt>
                <dd>{user.name ?? "Not set"}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Email</dt>
                <dd>{user.email ?? "Not set"}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-muted-foreground">No user data found.</p>
          )}
        </div>
      ) : (
        <div className="rounded-lg border bg-card p-6">
          <p className="text-muted-foreground">Sign in to see your user data.</p>
        </div>
      )}

      {/* Tech Stack */}
      <div className="rounded-lg border bg-card p-6">
        <h3 className="mb-4 font-semibold">Tech Stack</h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            { name: "Next.js 15", desc: "React framework" },
            { name: "Hono", desc: "Lightweight API framework" },
            { name: "NextAuth v5", desc: "Authentication" },
            { name: "Drizzle ORM", desc: "Database access" },
            { name: "Neon", desc: "Serverless Postgres" },
            { name: "TanStack Query", desc: "Data fetching" },
            { name: "Tailwind CSS", desc: "Styling" },
            { name: "shadcn/ui", desc: "UI components" },
          ].map((tech) => (
            <li key={tech.name} className="flex items-start gap-2">
              <span className="font-medium">{tech.name}</span>
              <span className="text-muted-foreground">- {tech.desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
