import {
  LayoutDashboard,
  BarChart3,
  FolderOpen,
  Users,
  CreditCard,
  Settings,
  Calculator,
  type LucideIcon,
} from 'lucide-react';

export type NavItem = {
  name: string;
  href: string;
  icon: LucideIcon;
};

export const sidebarNavItems: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Projects', href: '/dashboard/projects', icon: FolderOpen },
  { name: 'Team', href: '/dashboard/team', icon: Users },
  { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export const commandMenuActions = [
  {
    id: 'dashboard',
    name: 'Go to Dashboard',
    icon: LayoutDashboard,
    href: '/dashboard',
  },
  {
    id: 'projects',
    name: 'Go to Projects',
    icon: FolderOpen,
    href: '/dashboard/projects',
  },
  { id: 'team', name: 'Go to Team', icon: Users, href: '/dashboard/team' },
  {
    id: 'billing',
    name: 'Go to Billing',
    icon: CreditCard,
    href: '/dashboard/billing',
  },
  {
    id: 'settings',
    name: 'Go to Settings',
    icon: Settings,
    href: '/dashboard/settings',
  },
  {
    id: 'calc',
    name: 'Calculate Revenue metrics',
    icon: Calculator,
    href: '#',
  },
];
