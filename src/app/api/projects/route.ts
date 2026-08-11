import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { ProjectPriority } from '@/types/project.types';
import { isDemoActive } from '@/lib/demo';
import { demoProjects } from '@/lib/demo-data';

interface AssigneeInput {
  id?: string;
  name: string;
  initials?: string;
  avatarUrl?: string;
}

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) return NextResponse.json(demoProjects);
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

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) {
        // Demo Mode: never write — echo a plausible created project instead.
        const body = (await request.json().catch(() => ({}))) as {
          name?: string;
          description?: string;
          priority?: ProjectPriority;
          team?: { id?: string; name: string; initials?: string; avatarUrl?: string }[];
        };
        const id = `proj-${Date.now()}`;
        return NextResponse.json(
          {
            project: {
              id,
              name: body.name?.trim() || 'Untitled Project',
              description: body.description?.trim() || '',
              status: 'pending',
              priority: body.priority || 'medium',
              progress: 0,
              dueDate: null,
              team: body.team || [],
              columnId: 'pending',
            },
          },
          { status: 201 }
        );
      }
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = (await request.json()) as {
      name?: string;
      description?: string;
      priority?: ProjectPriority;
      team?: AssigneeInput[];
    };

    if (!body.name || body.name.trim().length < 3) {
      return NextResponse.json({ error: 'Project name is required' }, { status: 400 });
    }

    const newId = `proj-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    const { data: project, error: projectError } = await supabase
      .from('projects')
      .insert({
        id: newId,
        name: body.name.trim(),
        description: body.description?.trim() || null,
        status: 'pending',
        priority: body.priority || 'medium',
        progress: 0,
        column_id: 'pending',
        owner_id: user.id,
      })
      .select()
      .single();

    if (projectError) throw projectError;

    if (body.team && body.team.length > 0) {
      const rows = body.team.map((assignee) => ({
        project_id: newId,
        assignee_name: assignee.name,
        assignee_initials: assignee.initials || assignee.name.slice(0, 2).toUpperCase(),
        assignee_avatar_url: assignee.avatarUrl || null,
      }));
      const { error: assigneesError } = await supabase
        .from('project_assignees')
        .insert(rows);
      if (assigneesError) throw assigneesError;
    }

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
