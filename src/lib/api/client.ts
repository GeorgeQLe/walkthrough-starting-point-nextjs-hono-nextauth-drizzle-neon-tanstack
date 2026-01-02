/**
 * API CLIENT - Type-safe fetch wrapper
 *
 * WHY: Provide a typed interface for API calls.
 *
 * WHAT: Fetch wrapper with response types.
 *
 * HONO VS TRPC:
 *   tRPC: Automatic type inference from server to client
 *   Hono: Manual type definitions or hono/client
 *
 *   We're using a simple fetch wrapper here.
 *   For full type safety, you could use hono/client.
 */

// =============================================================================
// RESPONSE TYPES - Define what the API returns
// =============================================================================

export interface HealthResponse {
  status: string;
  timestamp: string;
  message: string;
}

export interface UserResponse {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
}

export interface ErrorResponse {
  error: string;
}

// =============================================================================
// API CLIENT - Fetch wrapper with types
// =============================================================================

/**
 * API Client
 *
 * WHY: Centralize API calls with type safety.
 *
 * WHAT: Object with methods for each endpoint.
 *
 * USAGE:
 *   const health = await api.health();
 *   const user = await api.user.me();
 */
export const api = {
  /**
   * Health Check
   */
  health: async (): Promise<HealthResponse> => {
    const res = await fetch("/api/health");
    return res.json();
  },

  /**
   * User endpoints
   */
  user: {
    /**
     * Get current user
     */
    me: async (): Promise<UserResponse | null> => {
      const res = await fetch("/api/user/me");
      if (!res.ok) return null;
      return res.json();
    },
  },
};
