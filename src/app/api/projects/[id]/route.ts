import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { ProjectStatus } from '@/types/project.types';
import { isDemoActive } from '@/lib/demo';
import { demoProjectDetails } from '@/lib/demo-data';

function formatDate(value: string | null | undefined): string {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${day}/${month}/${d.getFullYear()}`;
}

function computeDaysLeft(status: string, dueDate: string | null): number {
  if (status === 'completed' || !dueDate) return 0;
  const due = new Date(dueDate);
  if (Number.isNaN(due.getTime())) return 0;
  const diff = Math.ceil((due.getTime() - Date.now()) / (24 * 60 * 60 * 1000));
  return Math.max(0, diff);
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const { id } = await params;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) return NextResponse.json(demoProjectDetails);
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: project, error: projectError } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single();

    if (projectError) throw projectError;

    const { data: assignees } = await supabase
      .from('project_assignees')
      .select('*')
      .eq('project_id', id);

    const { data: milestones } = await supabase
      .from('project_milestones')
      .select('*')
      .eq('project_id', id)
      .order('start_date', { ascending: true });

    const statusMap: Record<string, string> = {
      pending: 'PENDING',
      'in-progress': 'ON GOING',
      completed: 'COMPLETED',
    };

    const team = (assignees || []).map((a) => ({
      id: a.id,
      name: a.assignee_name,
      email: `${a.assignee_name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      initials: a.assignee_initials,
      avatarUrl: a.assignee_avatar_url || `https://i.pravatar.cc/150?u=${a.id}`,
    }));

    return NextResponse.json({
      id: project.id,
      name: project.name,
      domain: 'Software Engineering',
      startDate: formatDate(project.created_at),
      dueDate: formatDate(project.due_date),
      totalMembers: team.length,
      status: statusMap[project.status] || 'PENDING',
      priority: project.priority || 'medium',
      description: project.description || '',
      progress: project.progress || 0,
      stats: {
        daysLeft: computeDaysLeft(project.status, project.due_date),
        totalTasks: (milestones || []).length,
        comments: 0,
      },
      team,
      milestones: (milestones || []).map((m) => ({
        id: m.id,
        name: m.name,
        startDate: m.start_date || '—',
        dueDate: m.due_date || '—',
        endDate: m.end_date || '—',
        status: m.status,
      })),
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) {
        return NextResponse.json({ success: true });
      }
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = (await request.json()) as {
      columnId?: string;
      status?: ProjectStatus;
      progress?: number;
      name?: string;
      description?: string;
      priority?: string;
      team?: { id?: string; name: string; initials?: string; avatarUrl?: string }[];
    };

    const updates: Record<string, unknown> = {};
    if (typeof body.columnId === 'string') updates.column_id = body.columnId;
    if (body.status) updates.status = body.status;
    if (typeof body.progress === 'number') updates.progress = body.progress;
    if (typeof body.name === 'string') updates.name = body.name;
    if (typeof body.description === 'string') updates.description = body.description;
    if (typeof body.priority === 'string') updates.priority = body.priority;
    updates.updated_at = new Date().toISOString();

    const { error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', id)
      .eq('owner_id', user.id);

    if (error) throw error;

    if (body.team) {
      const { error: deleteError } = await supabase
        .from('project_assignees')
        .delete()
        .eq('project_id', id);
      if (deleteError) throw deleteError;

      if (body.team.length > 0) {
        const rows = body.team.map((assignee) => ({
          project_id: id,
          assignee_name: assignee.name,
          assignee_initials: assignee.initials || assignee.name.slice(0, 2).toUpperCase(),
          assignee_avatar_url: assignee.avatarUrl || null,
        }));
        const { error: insertError } = await supabase
          .from('project_assignees')
          .insert(rows);
        if (insertError) throw insertError;
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) return NextResponse.json({ success: true });
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id)
      .eq('owner_id', user.id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
