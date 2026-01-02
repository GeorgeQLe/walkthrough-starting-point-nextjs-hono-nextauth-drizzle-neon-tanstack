/**
 * DATABASE CONNECTION - Neon Serverless Postgres
 *
 * WHY: Central database connection for the entire application.
 *
 * WHAT: Creates a singleton Drizzle instance connected to Neon.
 *
 * HONO VS TRPC: Identical - API layer doesn't affect DB connection.
 */

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const sql = neon(process.env.DATABASE_URL!);

export const db = drizzle(sql, { schema });
