export const API_ENDPOINTS = {
  analytics: '/api/analytics',
  billing: '/api/billing',
  dashboard: '/api/dashboard',
  notifications: '/api/notifications',
  profile: '/api/profile',
  projects: {
    base: '/api/projects',
    detail: (id: string) => `/api/projects/${id}`,
  },
  team: '/api/team',
  auth: {
    callback: '/auth/callback',
    confirm: '/auth/confirm',
    logout: '/auth/logout',
  },
} as const;

export type ApiEndpoints = typeof API_ENDPOINTS;
