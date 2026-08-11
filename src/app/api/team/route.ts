import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { TeamRole } from '@/types/team.types';
import { isDemoActive } from '@/lib/demo';
import { demoTeamActivity, demoTeamMembers } from '@/lib/demo-data';

function formatTimeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} minutes ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 2) return 'Yesterday';
  return `${diffDays} days ago`;
}

interface TeamMemberInput {
  name?: string;
  email?: string;
  title?: string;
  role?: TeamRole;
  message?: string;
}

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) {
        return NextResponse.json({ members: demoTeamMembers, activity: demoTeamActivity });
      }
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
        timestamp: formatTimeAgo(a.timestamp),
      })),
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) {
        // Demo Mode: never write — echo a plausible invited member instead.
        const body = (await request.json().catch(() => ({}))) as TeamMemberInput;
        const name = body.name?.trim() || body.email?.split('@')[0] || 'New Member';
        const initials = name
          .split(' ')
          .map((part) => part[0])
          .join('')
          .toUpperCase()
          .slice(0, 2);
        return NextResponse.json(
          {
            member: {
              id: `u-${Date.now()}`,
              name,
              title: body.title?.trim() || 'New Member',
              role: body.role || 'VIEWER',
              status: 'Offline',
              statusContext: 'Invite sent just now',
              avatarUrl: null,
              initials,
              accountStatus: 'pending',
              lastActiveDate: new Date().toISOString(),
            },
          },
          { status: 201 }
        );
      }
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = (await request.json()) as TeamMemberInput;
    if (!body.email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const name = body.name?.trim() || body.email.split('@')[0];
    const initials = name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const { data: member, error } = await supabase
      .from('team_members')
      .insert({
        name,
        title: body.title?.trim() || 'New Member',
        role: body.role || 'VIEWER',
        status: 'Offline',
        status_context: 'Invite sent just now',
        initials,
        account_status: 'pending',
        last_active_date: new Date().toISOString(),
        owner_id: user.id,
      })
      .select()
      .single();

    if (error) throw error;

    // Log the activity
    const displayName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'User';
    await supabase.from('team_activity').insert({
      type: 'user_added',
      actor: displayName,
      action: 'added',
      target: name,
      owner_id: user.id,
    });

    return NextResponse.json(
      {
        member: {
          id: member.id,
          name: member.name,
          title: member.title,
          role: member.role,
          status: member.status,
          statusContext: member.status_context,
          avatarUrl: member.avatar_url,
          initials: member.initials,
          accountStatus: member.account_status,
          lastActiveDate: member.last_active_date,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) return NextResponse.json({ success: true });
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = request.nextUrl;
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Member id is required' }, { status: 400 });
    }

    const body = (await request.json()) as {
      role?: TeamRole;
      title?: string;
      accountStatus?: 'active' | 'pending' | 'deactivated';
      status?: string;
      statusContext?: string;
      name?: string;
    };

    const updates: Record<string, unknown> = {};
    if (body.role) updates.role = body.role;
    if (typeof body.title === 'string') updates.title = body.title;
    if (body.accountStatus) updates.account_status = body.accountStatus;
    if (body.status) updates.status = body.status;
    if (typeof body.statusContext === 'string') updates.status_context = body.statusContext;
    if (body.name) {
      updates.name = body.name.trim();
      updates.initials = body.name
        .trim()
        .split(' ')
        .map((part) => part[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }

    const { error } = await supabase
      .from('team_members')
      .update(updates)
      .eq('id', id)
      .eq('owner_id', user.id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) return NextResponse.json({ success: true });
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const id = request.nextUrl.searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Member id is required' }, { status: 400 });
    }

    const { error } = await supabase
      .from('team_members')
      .delete()
      .eq('id', id)
      .eq('owner_id', user.id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
