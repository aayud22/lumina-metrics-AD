import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: projects, error: projectsError } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (projectsError) throw projectsError;

    const { data: assignees, error: assigneesError } = await supabase
      .from('project_assignees')
      .select('*');

    if (assigneesError) throw assigneesError;

    // Build the board data structure
    const projectsRecord: Record<string, unknown> = {};
    const columns: Record<string, { id: string; title: string; projectIds: string[] }> = {
      pending: { id: 'pending', title: 'Planning', projectIds: [] },
      'in-progress': { id: 'in-progress', title: 'Active Development', projectIds: [] },
      completed: { id: 'completed', title: 'Completed', projectIds: [] },
    };

    for (const project of projects || []) {
      const projectAssignees = (assignees || [])
        .filter((a) => a.project_id === project.id)
        .map((a) => ({
          id: a.id,
          name: a.assignee_name,
          initials: a.assignee_initials,
          avatarUrl: a.assignee_avatar_url,
        }));

      projectsRecord[project.id] = {
        id: project.id,
        name: project.name,
        description: project.description,
        status: project.status,
        priority: project.priority,
        progress: project.progress,
        dueDate: project.due_date,
        team: projectAssignees,
        columnId: project.column_id,
      };

      if (columns[project.column_id]) {
        columns[project.column_id].projectIds.push(project.id);
      }
    }

    return NextResponse.json({
      projects: projectsRecord,
      columns,
      columnOrder: ['pending', 'in-progress', 'completed'],
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
