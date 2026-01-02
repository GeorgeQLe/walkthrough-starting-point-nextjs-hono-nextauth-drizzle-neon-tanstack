/**
 * NEXTAUTH CONFIGURATION
 *
 * WHY: Configure authentication providers and database adapter.
 *
 * WHAT: NextAuth v5 setup with Google, GitHub, and Drizzle adapter.
 *
 * HONO VS TRPC: Identical - auth config doesn't depend on API layer.
 */

import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "@/lib/db";

export const { handlers, signIn, signOut, auth } = NextAuth({
  // Use Drizzle to store users in our database
  adapter: DrizzleAdapter(db),

  // OAuth providers
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    }),
  ],

  // Use JWT for session strategy (works well with serverless)
  session: {
    strategy: "jwt",
  },

  // Add user ID to session
  callbacks: {
    session({ session, token }) {
      if (token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
});
