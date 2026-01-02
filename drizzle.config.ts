/**
 * DRIZZLE CONFIG - Database Migration Settings
 *
 * WHY: Drizzle Kit needs configuration for migrations.
 *
 * WHAT: Schema location, database connection, migration settings.
 */

import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
