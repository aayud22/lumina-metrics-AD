import { initialProjectData } from '@/lib/projectBoardData';
import { ProjectDetails, TeamMember } from '@/types/projectDetails.types';

export const getProjectDetailsById = (id: string): ProjectDetails | null => {
  // Check if project exists in our dynamic Kanban board data
  const boardProject = initialProjectData.projects[id];

  if (!boardProject) {
    return null;
  }

  // Map the status enum
  const statusMap: Record<string, ProjectDetails['status']> = {
    pending: 'PENDING',
    'in-progress': 'ON GOING',
    completed: 'COMPLETED',
  };

  // Convert Assignee to TeamMember by adding a mock email
  const team: TeamMember[] = boardProject.team.map((t) => ({
    id: t.id,
    name: t.name,
    email: `${t.name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
    initials: t.initials,
    avatarUrl: t.avatarUrl || `https://i.pravatar.cc/150?u=${t.id}`,
  }));

  // Create deterministic mock numbers based on ID to make the screen look populated and realistic
  const idNum = parseInt(id.replace(/\D/g, '')) || 1;

  return {
    id: boardProject.id,
    name: boardProject.name,
    domain: 'Software Engineering',
    startDate: '01/01/2026',
    dueDate: boardProject.dueDate || '31/12/2026',
    totalMembers: boardProject.team.length,
    status: statusMap[boardProject.status] || 'PENDING',
    stats: {
      daysLeft: boardProject.status === 'completed' ? 0 : 12 + idNum * 2,
      totalTasks: 15 + idNum * 5,
      comments: 8 + idNum * 12,
    },
    team,
    milestones: [
      {
        id: `m1-${id}`,
        name: 'Planning & Requirements',
        startDate: '01/01/2026',
        dueDate: '15/01/2026',
        endDate: '14/01/2026',
        status: 'COMPLETED',
      },
      {
        id: `m2-${id}`,
        name: 'Design & Prototyping',
        startDate: '16/01/2026',
        dueDate: '30/01/2026',
        endDate: boardProject.status === 'completed' ? '28/01/2026' : undefined,
        status:
          boardProject.status === 'completed' ? 'COMPLETED' : 'IN PROGRESS',
      },
      {
        id: `m3-${id}`,
        name: 'Development Phase 1',
        startDate: '01/02/2026',
        dueDate: '28/02/2026',
        status: boardProject.status === 'completed' ? 'COMPLETED' : 'BACKLOG',
      },
    ],
  };
};
