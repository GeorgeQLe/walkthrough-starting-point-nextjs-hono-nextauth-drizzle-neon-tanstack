/**
 * PROVIDERS - Application Context Providers
 *
 * WHY: React apps need providers for global state.
 *
 * WHAT: Wraps app with SessionProvider and QueryClientProvider.
 *
 * HONO VS TRPC:
 *   tRPC: Needs api.Provider for tRPC client
 *   Hono: Only needs QueryClientProvider for caching
 *
 *   This is simpler! No tRPC client setup needed.
 */

"use client";

import { SessionProvider } from "next-auth/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  // Create QueryClient once per component instance
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30 * 1000, // 30 seconds
          },
        },
      })
  );

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </SessionProvider>
  );
}
