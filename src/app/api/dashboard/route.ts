import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    const { data: notifications } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    // Dashboard KPIs - computed from real data
    const { count: projectCount } = await supabase
      .from('projects')
      .select('*', { count: 'exact', head: true });

    const { count: teamCount } = await supabase
      .from('team_members')
      .select('*', { count: 'exact', head: true });

    // Get subscription for revenue data
    const { data: subscription } = await supabase
      .from('subscriptions')
      .select('price, tier')
      .eq('user_id', user.id)
      .single();

    return NextResponse.json({
      user: profile ? {
        name: profile.full_name || user.email?.split('@')[0] || 'User',
        email: user.email,
        avatarUrl: profile.avatar_url,
        jobTitle: profile.job_title,
      } : {
        name: user.email?.split('@')[0] || 'User',
        email: user.email,
      },
      notifications: (notifications || []).map((n) => ({
        id: n.id,
        title: n.title,
        message: n.message,
        time: formatTimeAgo(n.created_at),
        read: n.read,
      })),
      stats: {
        projectCount: projectCount || 0,
        teamCount: teamCount || 0,
        subscriptionPrice: subscription?.price || 0,
        tier: subscription?.tier || 'FREE',
      },
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

function formatTimeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}
