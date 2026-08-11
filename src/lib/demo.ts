/**
 * Demo Mode detection helpers (Server-side).
 *
 * Demo Mode is flagged with a non-HttpOnly cookie (`lm_demo=true`) that is set
 * when a visitor clicks "View Demo Dashboard" on the login/signup pages.
 *
 * - `updateSession` (proxy) reads the cookie to let unauthenticated visitors
 *   browse `/dashboard` and `/api/*` without being redirected to `/login`.
 * - API routes read the cookie to return the realistic seed data from
 *   `src/lib/demo-data.ts` instead of touching Supabase.
 *
 * Security invariants:
 * - Demo Mode never writes to Supabase (write handlers return mock success).
 * - A real authenticated user always takes precedence: the proxy clears the
 *   demo cookie the moment a session is detected, so demo data is never shown
 *   to signed-in users.
 */

import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';
import { DEMO_COOKIE_NAME } from './demo-constants';
export { DEMO_COOKIE_NAME };

/** Read the demo cookie inside an API route handler (server runtime). */
export async function isDemoActive(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(DEMO_COOKIE_NAME)?.value === 'true';
}

/** Read the demo cookie inside the proxy (which receives a NextRequest). */
export function isDemoRequest(request: NextRequest): boolean {
  return request.cookies.get(DEMO_COOKIE_NAME)?.value === 'true';
}
