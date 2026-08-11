/**
 * Demo Mode cookie helpers (Client-side only).
 *
 * These functions touch `document.cookie` and must only be used inside
 * Client Components / event handlers.
 */

import { DEMO_COOKIE_NAME } from './demo-constants';

/** Returns `true` when the browser currently carries the demo cookie. */
export function isDemoCookieSet(): boolean {
  if (typeof document === 'undefined') return false;
  return document.cookie
    .split('; ')
    .some((c) => c.startsWith(`${DEMO_COOKIE_NAME}=true`));
}

/** Sets the demo cookie so the proxy allows unauthenticated dashboard access. */
export function setDemoCookie(): void {
  document.cookie = `${DEMO_COOKIE_NAME}=true; path=/; max-age=3600; samesite=lax`;
}

/** Clears the demo cookie (e.g. when leaving demo mode). */
export function clearDemoCookie(): void {
  document.cookie = `${DEMO_COOKIE_NAME}=; path=/; max-age=0; samesite=lax`;
}
