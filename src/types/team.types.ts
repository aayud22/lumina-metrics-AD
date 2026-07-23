export type TeamRole = 'ADMIN' | 'EDITOR' | 'VIEWER';
export type TeamStatus = 'Online' | 'Away' | 'Offline';
export type ActivityType = 'user_added' | 'permissions_updated' | 'security_rotated' | 'account_deactivated';

export type AccountStatus = 'active' | 'pending' | 'deactivated';

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  role: TeamRole;
  status: TeamStatus;
  statusContext: string;
  avatarUrl?: string;
  initials: string;
  accountStatus: AccountStatus;
  lastActiveDate: string; // ISO string for easy sorting
}

export interface ActivityItem {
  id: string;
  type: ActivityType;
  actor: string;
  action: string;
  target?: string;
  timestamp: string;
}

export interface RoleStat {
  used: number;
  total?: number;
  isUnlimited?: boolean;
}

export interface TeamRoleDistribution {
  admins: RoleStat;
  editors: RoleStat;
  viewers: RoleStat;
}
