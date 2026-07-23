import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const { id } = await params;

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

    const idNum = parseInt(id.replace(/\D/g, '')) || 1;

    return NextResponse.json({
      id: project.id,
      name: project.name,
      domain: 'Software Engineering',
      startDate: '01/01/2026',
      dueDate: project.due_date || '31/12/2026',
      totalMembers: team.length,
      status: statusMap[project.status] || 'PENDING',
      stats: {
        daysLeft: project.status === 'completed' ? 0 : 12 + idNum * 2,
        totalTasks: 15 + idNum * 5,
        comments: 8 + idNum * 12,
      },
      team,
      milestones: (milestones || []).map((m) => ({
        id: m.id,
        name: m.name,
        startDate: m.start_date,
        dueDate: m.due_date,
        endDate: m.end_date,
        status: m.status,
      })),
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
