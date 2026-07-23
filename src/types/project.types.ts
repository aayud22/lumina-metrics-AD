export type ProjectStatus = 'pending' | 'in-progress' | 'completed';
export type ProjectPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Assignee {
  id: string;
  name: string;
  initials: string;
  avatarUrl?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description?: string;
  status: ProjectStatus;
  priority?: ProjectPriority;
  progress: number; // 0 to 100
  dueDate?: string;
  team: Assignee[];
  columnId: string;
}

export interface ProjectColumnData {
  id: string;
  title: string;
  projectIds: string[];
}

export interface ProjectBoardData {
  projects: Record<string, ProjectItem>;
  columns: Record<string, ProjectColumnData>;
  columnOrder: string[];
}

export interface ProjectFilterCriteria {
  statuses: ProjectStatus[];
}

export type ProjectSortOption = 'Due Date' | 'Progress' | 'Alphabetical' | null;
