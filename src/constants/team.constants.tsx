import { TeamMember, ActivityItem, TeamRoleDistribution } from '@/types/team.types';

export const MOCK_TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    title: 'Lead Product Designer',
    role: 'ADMIN',
    status: 'Online',
    statusContext: 'Last active 2m ago',
    avatarUrl: 'https://i.pravatar.cc/150?u=sarah',
    initials: 'SC',
    accountStatus: 'active',
    lastActiveDate: new Date(Date.now() - 2 * 60000).toISOString() // 2 mins ago
  },
  {
    id: '2',
    name: 'Marcus Thompson',
    title: 'Senior Frontend Engineer',
    role: 'EDITOR',
    status: 'Away',
    statusContext: 'In a meeting',
    avatarUrl: 'https://i.pravatar.cc/150?u=marcus',
    initials: 'MT',
    accountStatus: 'active',
    lastActiveDate: new Date(Date.now() - 60 * 60000).toISOString() // 1 hour ago
  },
  {
    id: '3',
    name: 'Leila Jaffery',
    title: 'Project Manager',
    role: 'EDITOR',
    status: 'Online',
    statusContext: 'Active in #project-omega',
    avatarUrl: 'https://i.pravatar.cc/150?u=leila',
    initials: 'LJ',
    accountStatus: 'active',
    lastActiveDate: new Date(Date.now()).toISOString() // now
  },
  {
    id: '4',
    name: 'Jordan Smith',
    title: 'Backend Architect',
    role: 'VIEWER',
    status: 'Offline',
    statusContext: 'Last active 4h ago',
    avatarUrl: 'https://i.pravatar.cc/150?u=jordan',
    initials: 'JS',
    accountStatus: 'active',
    lastActiveDate: new Date(Date.now() - 4 * 60 * 60000).toISOString() // 4 hours ago
  },
  {
    id: '5',
    name: 'Emily Davis',
    title: 'UX Researcher',
    role: 'VIEWER',
    status: 'Offline',
    statusContext: 'Invite sent 2 days ago',
    initials: 'ED',
    accountStatus: 'pending',
    lastActiveDate: new Date(Date.now() - 48 * 60 * 60000).toISOString() // 2 days ago
  },
  {
    id: '6',
    name: 'Michael Chang',
    title: 'Data Analyst',
    role: 'EDITOR',
    status: 'Offline',
    statusContext: 'Invite sent 5 days ago',
    initials: 'MC',
    accountStatus: 'pending',
    lastActiveDate: new Date(Date.now() - 120 * 60 * 60000).toISOString() // 5 days ago
  },
  {
    id: '7',
    name: 'Anna Williams',
    title: 'Former QA Lead',
    role: 'VIEWER',
    status: 'Offline',
    statusContext: 'Deactivated on Jan 15',
    initials: 'AW',
    accountStatus: 'deactivated',
    lastActiveDate: new Date('2026-01-15T00:00:00Z').toISOString()
  }
];

export const MOCK_TEAM_ACTIVITY: ActivityItem[] = [
  {
    id: 'a1',
    type: 'user_added',
    actor: 'Sarah Chen',
    action: 'added',
    target: 'Liam Vance to Design Team',
    timestamp: '12 minutes ago'
  },
  {
    id: 'a2',
    type: 'permissions_updated',
    actor: 'Marcus Thompson',
    action: 'updated permissions for',
    target: 'Project Alpha',
    timestamp: '1 hour ago'
  },
  {
    id: 'a3',
    type: 'security_rotated',
    actor: 'System',
    action: 'rotated security keys for',
    target: '4 members',
    timestamp: '3 hours ago'
  },
  {
    id: 'a4',
    type: 'account_deactivated',
    actor: 'Alex Rivera',
    action: 'deactivated',
    target: 'Guest Account #402',
    timestamp: 'Yesterday'
  }
];

export const MOCK_ROLE_DISTRIBUTION: TeamRoleDistribution = {
  admins: { used: 4, total: 5 },
  editors: { used: 12, total: 20 },
  viewers: { used: 99, isUnlimited: true }
};
