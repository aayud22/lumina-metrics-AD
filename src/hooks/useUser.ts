'use client';

import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';
import { ROUTES } from '@/constants/routes';
import { DEMO_USER } from '@/lib/demo-constants';
import { clearDemoCookie, isDemoCookieSet } from '@/lib/demo-client';

export function useUser() {
  const { user, session, loading } = useAuth();
  const supabase = createClient();

  const isDemo = !loading && !user && isDemoCookieSet();

  const getDisplayName = () => {
    if (user?.user_metadata?.full_name) {
      return user.user_metadata.full_name;
    }
    if (user?.email) {
      return user.email.split('@')[0];
    }
    return 'User';
  };

  const getInitials = () => {
    const name = getDisplayName();
    return name
      .split(' ')
      .map((part: string) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return {
    user,
    session,
    loading,
    isDemo,
    displayName: isDemo ? DEMO_USER.name : getDisplayName(),
    email: isDemo ? DEMO_USER.email : (user?.email ?? ''),
    initials: isDemo ? DEMO_USER.initials : getInitials(),
    avatarUrl: isDemo ? DEMO_USER.avatarUrl : (user?.user_metadata?.avatar_url ?? null),
    signOut: async () => {
      // In demo mode "log out" means leaving the demo (there is no real session).
      if (isDemo) {
        clearDemoCookie();
        window.location.href = ROUTES.auth.login;
        return;
      }
      await supabase.auth.signOut();
      window.location.href = ROUTES.auth.login;
    },
  };
}
