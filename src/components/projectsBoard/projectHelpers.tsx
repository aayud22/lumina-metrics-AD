import { Circle, Loader2, CheckCircle2, CheckSquare } from 'lucide-react';
import { ProjectStatus } from '@/types/project.types';

export const getColumnIcon = (id: string) => {
  switch (id) {
    case 'pending':
      return <Circle className="w-4 h-4 text-muted-foreground" />;
    case 'in-progress':
      return <Loader2 className="w-4 h-4 text-blue-500 animate-spin-slow" />;
    case 'completed':
      return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
    default:
      return <CheckSquare className="w-4 h-4 text-purple-500" />;
  }
};

export const getStatusBadgeVariant = (
  status: ProjectStatus
): 'default' | 'secondary' | 'outline' => {
  switch (status) {
    case 'completed':
      return 'default';
    case 'in-progress':
      return 'secondary';
    case 'pending':
    default:
      return 'outline';
  }
};
