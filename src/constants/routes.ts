export const ROUTES = {
  home: '/',
  login: '/login',
  signup: '/signup',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  verifyOtp: '/verify-otp',
  auth: {
    login: '/login',
    signup: '/signup',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
    verifyOtp: '/verify-otp',
    callback: '/auth/callback',
    confirm: '/auth/confirm',
    logout: '/auth/logout',
  },
  dashboard: {
    base: '/dashboard',
    analytics: {
      base: '/dashboard/analytics',
      performingPages: '/dashboard/analytics/performing-pages',
    },
    projects: {
      base: '/dashboard/projects',
      detail: (id: string) => `/dashboard/projects/${id}`,
    },
    team: {
      base: '/dashboard/team',
      activity: '/dashboard/team/activity',
    },
    billing: '/dashboard/billing',
    settings: '/dashboard/settings',
  },
  profile: {
    base: '/dashboard/settings',
    settings: '/dashboard/settings',
  },
  api: {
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
  },
} as const;

export type Routes = typeof ROUTES;
