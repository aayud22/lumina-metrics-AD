'use client';

import { useAuth } from '@/contexts/AuthContext';
import { isDemoCookieSet } from '@/lib/demo-client';

/**
 * Detects whether the current visitor is browsing in Demo Mode.
 *
 * Demo Mode is only active when:
 *  - the `lm_demo` cookie is set, AND
 *  - no real Supabase user is signed in.
 *
 * A signed-in user always wins over the demo flag, so this hook returns
 * `false` for authenticated users regardless of the cookie.
 */
export function useDemo() {
  const { user, loading } = useAuth();

  const isDemo = !loading && !user && isDemoCookieSet();

  return { isDemo, loading };
}
