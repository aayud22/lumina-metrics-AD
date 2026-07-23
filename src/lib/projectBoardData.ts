import { ProjectBoardData } from '@/types/project.types';

export const initialProjectData: ProjectBoardData = {
  projects: {
    'proj-1': {
      id: 'proj-1',
      name: 'Redesign Landing Page',
      description:
        'Complete visual overhaul of the main marketing site to improve conversions.',
      status: 'in-progress',
      progress: 65,
      dueDate: 'Oct 24',
      team: [
        { id: 'u1', name: 'Alex Reyes', initials: 'AR' },
        { id: 'u2', name: 'Jane Doe', initials: 'JD' },
        { id: 'u3', name: 'Mike Kramer', initials: 'MK' },
      ],
      columnId: 'in-progress',
    },
    'proj-2': {
      id: 'proj-2',
      name: 'Stripe API Integration',
      description:
        'Backend integration to support new enterprise subscription plans.',
      status: 'completed',
      progress: 100,
      dueDate: 'Sep 12',
      team: [
        { id: 'u2', name: 'Jane Doe', initials: 'JD' },
        { id: 'u4', name: 'Tom Smith', initials: 'TS' },
      ],
      columnId: 'completed',
    },
    'proj-3': {
      id: 'proj-3',
      name: 'User Authentication V2',
      description: 'Migrating to OAuth2 and implementing passkey support.',
      status: 'in-progress',
      progress: 30,
      dueDate: 'Nov 05',
      team: [{ id: 'u3', name: 'Mike Kramer', initials: 'MK' }],
      columnId: 'in-progress',
    },
    'proj-4': {
      id: 'proj-4',
      name: 'Mobile App Wireframes',
      description:
        'Initial design phases for the iOS and Android companion app.',
      status: 'pending',
      progress: 0,
      team: [
        { id: 'u1', name: 'Alex Reyes', initials: 'AR' },
        { id: 'u4', name: 'Tom Smith', initials: 'TS' },
      ],
      columnId: 'pending',
    },
    'proj-5': {
      id: 'proj-5',
      name: 'Q4 Marketing Campaign',
      description: 'Holiday promotional material and ad spend allocation.',
      status: 'pending',
      progress: 10,
      dueDate: 'Dec 01',
      team: [{ id: 'u2', name: 'Jane Doe', initials: 'JD' }],
      columnId: 'pending',
    },
  },
  columns: {
    pending: {
      id: 'pending',
      title: 'Planning',
      projectIds: ['proj-4', 'proj-5'],
    },
    'in-progress': {
      id: 'in-progress',
      title: 'Active Development',
      projectIds: ['proj-1', 'proj-3'],
    },
    completed: {
      id: 'completed',
      title: 'Completed',
      projectIds: ['proj-2'],
    },
  },
  columnOrder: ['pending', 'in-progress', 'completed'],
};
