/**
 * NEXTAUTH API ROUTE
 *
 * WHY: NextAuth needs an API route to handle authentication.
 *
 * WHAT: Exports handlers for GET and POST requests.
 */

import { handlers } from "@/auth";

export const { GET, POST } = handlers;
