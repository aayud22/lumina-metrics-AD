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
import { ROUTES } from './routes';

export type NavItem = {
  name: string;
  href: string;
  icon: LucideIcon;
};

export const sidebarNavItems: NavItem[] = [
  { name: 'Dashboard', href: ROUTES.dashboard.base, icon: LayoutDashboard },
  { name: 'Analytics', href: ROUTES.dashboard.analytics.base, icon: BarChart3 },
  { name: 'Projects', href: ROUTES.dashboard.projects.base, icon: FolderOpen },
  { name: 'Team', href: ROUTES.dashboard.team.base, icon: Users },
  { name: 'Billing', href: ROUTES.dashboard.billing, icon: CreditCard },
  { name: 'Settings', href: ROUTES.dashboard.settings, icon: Settings },
];

export const commandMenuActions = [
  {
    id: 'dashboard',
    name: 'Go to Dashboard',
    icon: LayoutDashboard,
    href: ROUTES.dashboard.base,
  },
  {
    id: 'projects',
    name: 'Go to Projects',
    icon: FolderOpen,
    href: ROUTES.dashboard.projects.base,
  },
  { id: 'team', name: 'Go to Team', icon: Users, href: ROUTES.dashboard.team.base },
  {
    id: 'billing',
    name: 'Go to Billing',
    icon: CreditCard,
    href: ROUTES.dashboard.billing,
  },
  {
    id: 'settings',
    name: 'Go to Settings',
    icon: Settings,
    href: ROUTES.dashboard.settings,
  },
  {
    id: 'calc',
    name: 'Calculate Revenue metrics',
    icon: Calculator,
    href: '#',
  },
];
