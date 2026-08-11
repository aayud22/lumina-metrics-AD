/**
 * Shared constants for Demo Mode.
 *
 * These values are intentionally framework-agnostic (no `next/*` or `@supabase/*`
 * imports) so they can be safely imported from both Server Components / API routes
 * (via `src/lib/demo.ts`) and Client Components (via `src/hooks/useDemo.ts`).
 */

/** Cookie name used to flag that the browser is in Demo Mode. */
export const DEMO_COOKIE_NAME = 'lm_demo';

/** A realistic identity shown across the app while in Demo Mode. */
export const DEMO_USER = {
  id: 'demo-user',
  name: 'Alex Morgan',
  email: 'alex@luminametrics.com',
  avatarUrl: null as string | null,
  jobTitle: 'Founder & CEO',
  initials: 'AM',
};
