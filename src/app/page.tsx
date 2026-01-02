/**
 * HOME PAGE - Landing with Hono API Demo
 *
 * WHY: Main entry point showing the Hono stack.
 *
 * WHAT: Server component with client-side data fetching demo.
 *
 * HONO VS TRPC:
 *   tRPC: Server can call procedures directly
 *   Hono: Server can call DB directly or use fetch
 *
 *   For this page, we demonstrate client-side fetching
 *   to show how Hono API calls work.
 */

import { auth } from "@/auth";
import { Header } from "@/components/header";
import { HomeContent } from "./home-content";

export default async function HomePage() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <section className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">
            {session?.user
              ? `Welcome back, ${session.user.name ?? "User"}!`
              : "Welcome to Next.js + Hono Starter"}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {session?.user
              ? "Your data is fetched via the Hono API."
              : "A modern full-stack starter with Hono API."}
          </p>
        </section>

        {/* Client-side Demo */}
        <HomeContent />
      </main>
    </div>
  );
}
