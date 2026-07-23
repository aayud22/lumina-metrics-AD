import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: members, error: membersError } = await supabase
      .from('team_members')
      .select('*')
      .order('created_at', { ascending: false });

    if (membersError) throw membersError;

    const { data: activity, error: activityError } = await supabase
      .from('team_activity')
      .select('*')
      .order('timestamp', { ascending: false });

    if (activityError) throw activityError;

    return NextResponse.json({
      members: (members || []).map((m) => ({
        id: m.id,
        name: m.name,
        title: m.title,
        role: m.role,
        status: m.status,
        statusContext: m.status_context,
        avatarUrl: m.avatar_url,
        initials: m.initials,
        accountStatus: m.account_status,
        lastActiveDate: m.last_active_date,
      })),
      activity: (activity || []).map((a) => ({
        id: a.id,
        type: a.type,
        actor: a.actor,
        action: a.action,
        target: a.target,
        timestamp: a.timestamp,
      })),
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
