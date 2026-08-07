import { ProjectPriority } from '@/types/project.types';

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
