export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  initials: string;
}

export interface Milestone {
  id: string;
  name: string;
  startDate: string;
  dueDate: string;
  endDate?: string;
  status: 'BACKLOG' | 'IN PROGRESS' | 'COMPLETED';
}

export interface ProjectStats {
  daysLeft: number;
  totalTasks: number;
  comments: number;
}

export interface ProjectDetails {
  id: string;
  name: string;
  domain: string;
  startDate: string;
  dueDate: string;
  totalMembers: number;
  status: 'ON GOING' | 'COMPLETED' | 'PENDING';
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  description?: string;
  progress?: number;
  stats: ProjectStats;
  team: TeamMember[];
  milestones: Milestone[];
}
