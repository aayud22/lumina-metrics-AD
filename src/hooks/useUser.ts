'use client';

import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';
import { ROUTES } from '@/constants/routes';

export function useUser() {
  const { user, session, loading } = useAuth();
  const supabase = createClient();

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
    displayName: getDisplayName(),
    email: user?.email ?? '',
    initials: getInitials(),
    avatarUrl: user?.user_metadata?.avatar_url ?? null,
    signOut: async () => {
      await supabase.auth.signOut();
      window.location.href = ROUTES.auth.login;
    },
  };
}
