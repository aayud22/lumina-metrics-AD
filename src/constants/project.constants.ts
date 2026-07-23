import { Assignee, ProjectPriority } from '@/types/project.types';

export const MOCK_ASSIGNEES: Assignee[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    initials: 'SJ',
    avatarUrl: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    id: '2',
    name: 'Michael Chen',
    initials: 'MC',
    avatarUrl: 'https://i.pravatar.cc/150?u=michael',
  },
  {
    id: '3',
    name: 'Alex Rivera',
    initials: 'AR',
    avatarUrl: 'https://i.pravatar.cc/150?u=alex',
  },
  {
    id: '4',
    name: 'Emily Davis',
    initials: 'ED',
    avatarUrl: 'https://i.pravatar.cc/150?u=emily',
  },
];

export const PROJECT_PRIORITIES: {
  value: ProjectPriority;
  label: string;
  activeClasses: string;
}[] = [
  {
    value: 'low',
    label: 'Low',
    activeClasses: 'bg-white/10 text-white border-transparent',
  },
  {
    value: 'medium',
    label: 'Medium',
    activeClasses: 'bg-primary/20 text-primary border-transparent',
  },
  {
    value: 'high',
    label: 'High',
    activeClasses: 'bg-blue-500/20 text-blue-300 border-transparent',
  },
  {
    value: 'urgent',
    label: 'Urgent',
    activeClasses: 'bg-red-500/20 text-red-300 border-transparent',
  },
];
