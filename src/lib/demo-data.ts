/**
 * Demo Mode seed data.
 *
 * This module is imported ONLY by server-side API routes (never by Client
 * Components) so it is safe to keep here alongside server-only helpers. It
 * mirrors the exact JSON shape each real API route returns so the existing
 * dashboard pages render without any changes.
 *
 * When the `lm_demo` cookie is present and no Supabase user is signed in, the
 * API routes short-circuit and return these payloads instead of querying the
 * database.
 */

import type { DashboardData, AnalyticsData, TopPageItem } from '@/types';
import type { BillingDataResponse } from '@/types/billing.types';
import { InvoiceStatus, SubscriptionTier } from '@/types/billing.types';
import type { ProjectBoardData } from '@/types/project.types';
import type { ProjectDetails } from '@/types/projectDetails.types';
import type { TeamMember, ActivityItem } from '@/types/team.types';
import { DEMO_USER } from './demo-constants';

// ---------------------------------------------------------------------------
// Dashboard
// ---------------------------------------------------------------------------

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const DASHBOARD_GROWTH = [
  8230, 8574, 8921, 9305, 9688, 10110,
  10542, 10981, 11460, 11902, 12348, 12480,
];

export const demoDashboardData: DashboardData = {
  kpis: [
    {
      title: 'TOTAL REVENUE',
      value: '$48,240.00',
      change: 12.4,
      changeType: 'increase',
      icon: 'wallet',
    },
    {
      title: 'ACTIVE USERS',
      value: '12,480',
      change: 8.2,
      changeType: 'increase',
      icon: 'users',
    },
    {
      title: 'CHURN RATE',
      value: '2.30%',
      change: 0.4,
      changeType: 'decrease',
      icon: 'churn',
    },
    {
      title: 'AVG. SUBSCRIPTION',
      value: '$84.50',
      change: 3.1,
      changeType: 'increase',
      icon: 'subscription',
      planMix: [
        { label: 'Basic', percentage: 42 },
        { label: 'Pro', percentage: 58 },
      ],
    },
  ],
  revenueTrend: MONTHS.map((date, i) => ({
    date,
    value: [31200, 33500, 34100, 36200, 37900, 40100, 42200, 43800, 45600, 46800, 47500, 48240][i],
  })),
  revenueBar: MONTHS.map((date, i) => ({
    date,
    value: [31200, 33500, 34100, 36200, 37900, 40100, 42200, 43800, 45600, 46800, 47500, 48240][i],
  })),
  userGrowth: MONTHS.map((date, i) => ({
    date,
    value: DASHBOARD_GROWTH[i],
    new: [410, 380, 442, 465, 489, 512, 468, 520, 556, 578, 601, 586][i],
    returning: Math.round(DASHBOARD_GROWTH[i] * 0.62),
  })),
  deviceDistribution: [
    { name: 'Desktop', value: 62, fill: '#a855f7' },
    { name: 'Mobile', value: 28, fill: '#c084fc' },
    { name: 'Tablet', value: 10, fill: '#e9d5ff' },
  ],
  recentActivity: [
    {
      id: 'tx-01',
      customer: { name: 'Acme Corp', email: 'billing@acmecorp.com', initials: 'AC' },
      plan: 'Enterprise',
      amount: '$499.00',
      date: 'Aug 5, 2026',
      status: 'Successful',
    },
    {
      id: 'tx-02',
      customer: { name: 'Northwind Labs', email: 'ops@northwind.io', initials: 'NL' },
      plan: 'Pro',
      amount: '$99.00',
      date: 'Aug 5, 2026',
      status: 'Successful',
    },
    {
      id: 'tx-03',
      customer: { name: 'Blue Peak Studio', email: 'hello@bluepeak.design', initials: 'BP' },
      plan: 'Starter',
      amount: '$29.00',
      date: 'Aug 4, 2026',
      status: 'Pending',
    },
    {
      id: 'tx-04',
      customer: { name: 'Vertex Analytics', email: 'finance@vertexanalytics.com', initials: 'VA' },
      plan: 'Enterprise',
      amount: '$499.00',
      date: 'Aug 4, 2026',
      status: 'Successful',
    },
    {
      id: 'tx-05',
      customer: { name: 'Hyperloop Inc.', email: 'team@hyperloop.dev', initials: 'HI' },
      plan: 'Pro',
      amount: '$99.00',
      date: 'Aug 3, 2026',
      status: 'Failed',
    },
    {
      id: 'tx-06',
      customer: { name: 'Pinecone Media', email: 'billing@pinecone.media', initials: 'PM' },
      plan: 'Pro',
      amount: '$99.00',
      date: 'Aug 3, 2026',
      status: 'Successful',
    },
    {
      id: 'tx-07',
      customer: { name: 'Solstice SaaS', email: 'accounts@solsticesaas.com', initials: 'SS' },
      plan: 'Starter',
      amount: '$29.00',
      date: 'Aug 2, 2026',
      status: 'Successful',
    },
    {
      id: 'tx-08',
      customer: { name: 'Ironclad Systems', email: 'ap@ironcladsys.com', initials: 'IS' },
      plan: 'Enterprise',
      amount: '$499.00',
      date: 'Aug 2, 2026',
      status: 'Pending',
    },
    {
      id: 'tx-09',
      customer: { name: 'Brightwave', email: 'team@brightwave.co', initials: 'BW' },
      plan: 'Pro',
      amount: '$99.00',
      date: 'Aug 1, 2026',
      status: 'Successful',
    },
    {
      id: 'tx-10',
      customer: { name: 'Lumen Digital', email: 'billing@lumendigital.com', initials: 'LD' },
      plan: 'Starter',
      amount: '$29.00',
      date: 'Jul 31, 2026',
      status: 'Successful',
    },
    {
      id: 'tx-11',
      customer: { name: 'Cascade Health', email: 'ops@cascadehealth.com', initials: 'CH' },
      plan: 'Pro',
      amount: '$99.00',
      date: 'Jul 30, 2026',
      status: 'Successful',
    },
    {
      id: 'tx-12',
      customer: { name: 'Quantica', email: 'finance@quantica.ai', initials: 'QA' },
      plan: 'Enterprise',
      amount: '$499.00',
      date: 'Jul 30, 2026',
      status: 'Failed',
    },
  ],
};

export const demoDashboardNotifications = [
  {
    id: 'notif-01',
    title: 'Monthly report ready',
    message: 'Your August analytics report has been generated and is ready to download.',
    time: 'Just now',
    read: false,
  },
  {
    id: 'notif-02',
    title: 'Payment succeeded',
    message: 'Your invoice #INV-2084 for $499.00 was paid successfully.',
    time: '2h ago',
    read: false,
  },
  {
    id: 'notif-03',
    title: 'New signup spike detected',
    message: 'Signups are up 24% compared to last week. Check the analytics for details.',
    time: '5h ago',
    read: false,
  },
  {
    id: 'notif-04',
    title: 'Team invite accepted',
    message: 'Priya Sharma accepted your invitation to join the workspace.',
    time: '1d ago',
    read: true,
  },
  {
    id: 'notif-05',
    title: 'API key expiring soon',
    message: 'Your API key "Production - Analytics" expires in 7 days. Rotate it to avoid downtime.',
    time: '2d ago',
    read: true,
  },
];

// ---------------------------------------------------------------------------
// Analytics
// ---------------------------------------------------------------------------

const SESSION_TREND = [18200, 20400, 21300, 22600, 24100, 25800, 27400];

export const demoAnalyticsData: AnalyticsData = {
  kpis: [
    {
      title: 'TOTAL SESSIONS',
      value: '248,312',
      change: 14.2,
      changeType: 'increase',
      icon: 'users',
      trendData: SESSION_TREND,
    },
    {
      title: 'AVG. SESSION',
      value: '4m 32s',
      change: 3.5,
      changeType: 'increase',
      icon: 'clock',
      trendData: SESSION_TREND,
    },
    {
      title: 'CONVERSION RATE',
      value: '3.85%',
      change: 0.6,
      changeType: 'increase',
      icon: 'target',
      trendData: SESSION_TREND,
    },
    {
      title: 'BOUNCE RATE',
      value: '32.4%',
      change: 1.1,
      changeType: 'decrease',
      icon: 'bounce',
      trendData: SESSION_TREND.map((v) => Math.round(v / 260)),
    },
  ],
  engagementOverview: MONTHS.map((month, i) => ({
    month,
    desktop: [210, 242, 268, 290, 315, 341, 372, 398, 431, 468, 512, 548][i],
    mobile: [118, 132, 149, 158, 176, 192, 214, 229, 251, 276, 305, 332][i],
  })),
  deviceDistribution: [
    { name: 'Desktop', value: 58, fill: '#818cf8' },
    { name: 'Mobile', value: 34, fill: '#c084fc' },
    { name: 'Tablet', value: 8, fill: '#e9d5ff' },
  ],
  topPages: [
    {
      url: '/pricing',
      visitors: '18,420',
      avgTime: '3m 42s',
      goalCompletion: 72,
    },
    {
      url: '/features/analytics',
      visitors: '14,830',
      avgTime: '4m 12s',
      goalCompletion: 64,
    },
    {
      url: '/dashboard',
      visitors: '12,905',
      avgTime: '6m 08s',
      goalCompletion: 88,
    },
    {
      url: '/blog/10-dashboard-metrics',
      visitors: '9,310',
      avgTime: '2m 51s',
      goalCompletion: 41,
    },
    {
      url: '/features/reports',
      visitors: '8,764',
      avgTime: '3m 25s',
      goalCompletion: 57,
    },
    {
      url: '/integrations',
      visitors: '7,028',
      avgTime: '2m 40s',
      goalCompletion: 49,
    },
    {
      url: '/docs/api',
      visitors: '6,512',
      avgTime: '5m 03s',
      goalCompletion: 36,
    },
    {
      url: '/blog/b2b-retention',
      visitors: '5,906',
      avgTime: '3m 18s',
      goalCompletion: 38,
    },
    {
      url: '/features/team-collab',
      visitors: '4,821',
      avgTime: '2m 58s',
      goalCompletion: 52,
    },
    {
      url: '/signup',
      visitors: '4,150',
      avgTime: '1m 44s',
      goalCompletion: 61,
    },
  ],
};

export const demoPerformingPages: TopPageItem[] = [
  {
    url: '/pricing',
    visitors: '18,420',
    avgTime: '3m 42s',
    goalCompletion: 72,
  },
  {
    url: '/features/analytics',
    visitors: '14,830',
    avgTime: '4m 12s',
    goalCompletion: 64,
  },
  {
    url: '/dashboard',
    visitors: '12,905',
    avgTime: '6m 08s',
    goalCompletion: 88,
  },
  {
    url: '/blog/10-dashboard-metrics',
    visitors: '9,310',
    avgTime: '2m 51s',
    goalCompletion: 41,
  },
  {
    url: '/features/reports',
    visitors: '8,764',
    avgTime: '3m 25s',
    goalCompletion: 57,
  },
  {
    url: '/integrations',
    visitors: '7,028',
    avgTime: '2m 40s',
    goalCompletion: 49,
  },
  {
    url: '/docs/api',
    visitors: '6,512',
    avgTime: '5m 03s',
    goalCompletion: 36,
  },
  {
    url: '/blog/b2b-retention',
    visitors: '5,906',
    avgTime: '3m 18s',
    goalCompletion: 38,
  },
  {
    url: '/features/team-collab',
    visitors: '4,821',
    avgTime: '2m 58s',
    goalCompletion: 52,
  },
  {
    url: '/signup',
    visitors: '4,150',
    avgTime: '1m 44s',
    goalCompletion: 61,
  },
  {
    url: '/security',
    visitors: '3,640',
    avgTime: '2m 31s',
    goalCompletion: 44,
  },
  {
    url: '/changelog/v2.4',
    visitors: '2,988',
    avgTime: '1m 58s',
    goalCompletion: 33,
  },
  {
    url: '/blog/ai-for-saas',
    visitors: '2,371',
    avgTime: '4m 06s',
    goalCompletion: 29,
  },
];

// ---------------------------------------------------------------------------
// Billing
// ---------------------------------------------------------------------------

function nextBillingDate(): string {
  const d = new Date();
  d.setMonth(d.getMonth() + 1);
  return d.toISOString();
}

export const demoBilling: BillingDataResponse = {
  plan: {
    id: 'demo-plan',
    tier: SubscriptionTier.ENTERPRISE,
    name: 'Enterprise Growth',
    price: 499,
    interval: 'mo',
    nextBillingDate: nextBillingDate(),
    seatsIncluded: 50,
    apiCredits: 1_000_000,
    storageGB: 500,
  },
  usage: {
    apiCalls: 412_800,
    apiLimit: 1_000_000,
    seatsUsed: 32,
    seatsLimit: 50,
  },
  paymentMethod: {
    id: 'demo-pm',
    type: 'card',
    last4: '4242',
    expiryMonth: 12,
    expiryYear: 26,
  },
  invoices: [
    { id: 'inv-01', invoiceNumber: 'INV-2084', status: InvoiceStatus.PAID, amount: 499, billingDate: '2026-08-01', downloadUrl: '#' },
    { id: 'inv-02', invoiceNumber: 'INV-2071', status: InvoiceStatus.PAID, amount: 499, billingDate: '2026-07-01', downloadUrl: '#' },
    { id: 'inv-03', invoiceNumber: 'INV-2058', status: InvoiceStatus.PAID, amount: 499, billingDate: '2026-06-01', downloadUrl: '#' },
    { id: 'inv-04', invoiceNumber: 'INV-2044', status: InvoiceStatus.PAID, amount: 499, billingDate: '2026-05-01', downloadUrl: '#' },
    { id: 'inv-05', invoiceNumber: 'INV-2030', status: InvoiceStatus.PAID, amount: 499, billingDate: '2026-04-01', downloadUrl: '#' },
    { id: 'inv-06', invoiceNumber: 'INV-2016', status: InvoiceStatus.PENDING, amount: 499, billingDate: '2026-03-01', downloadUrl: '#' },
    { id: 'inv-07', invoiceNumber: 'INV-2002', status: InvoiceStatus.PAID, amount: 499, billingDate: '2026-02-01', downloadUrl: '#' },
    { id: 'inv-08', invoiceNumber: 'INV-1989', status: InvoiceStatus.REFUNDED, amount: 249, billingDate: '2026-01-01', downloadUrl: '#' },
  ],
};

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export const demoProjects: ProjectBoardData = {
  projects: {
    'proj-01': {
      id: 'proj-01',
      name: 'Website Redesign',
      description: 'Refresh marketing site with new brand system and landing pages.',
      status: 'in-progress',
      priority: 'high',
      progress: 68,
      dueDate: '2026-09-12',
      team: [
        { id: 'u-alex', name: 'Alex Morgan', initials: 'AM' },
        { id: 'u-priya', name: 'Priya Sharma', initials: 'PS' },
        { id: 'u-marcus', name: 'Marcus Chen', initials: 'MC' },
      ],
      columnId: 'in-progress',
    },
    'proj-02': {
      id: 'proj-02',
      name: 'Mobile App v2',
      description: 'Native iOS and Android apps with offline support and push notifications.',
      status: 'in-progress',
      priority: 'urgent',
      progress: 42,
      dueDate: '2026-10-04',
      team: [
        { id: 'u-sofia', name: 'Sofia Rodriguez', initials: 'SR' },
        { id: 'u-dev', name: 'Dev Patel', initials: 'DP' },
      ],
      columnId: 'in-progress',
    },
    'proj-03': {
      id: 'proj-03',
      name: 'API Gateway Migration',
      description: 'Move traffic to the new edge gateway and deprecate legacy proxy.',
      status: 'in-progress',
      priority: 'medium',
      progress: 75,
      dueDate: '2026-08-28',
      team: [
        { id: 'u-marcus', name: 'Marcus Chen', initials: 'MC' },
      ],
      columnId: 'in-progress',
    },
    'proj-04': {
      id: 'proj-04',
      name: 'Customer Analytics Portal',
      description: 'Self-serve analytics portal with scheduled reports and data export.',
      status: 'pending',
      priority: 'high',
      progress: 0,
      dueDate: '2026-11-15',
      team: [
        { id: 'u-priya', name: 'Priya Sharma', initials: 'PS' },
        { id: 'u-elena', name: 'Elena Petrova', initials: 'EP' },
      ],
      columnId: 'pending',
    },
    'proj-05': {
      id: 'proj-05',
      name: 'Billing Overhaul',
      description: 'New pricing page, upgrade flows, and automated dunning emails.',
      status: 'pending',
      priority: 'medium',
      progress: 10,
      dueDate: '2026-12-01',
      team: [
        { id: 'u-sofia', name: 'Sofia Rodriguez', initials: 'SR' },
      ],
      columnId: 'pending',
    },
    'proj-06': {
      id: 'proj-06',
      name: 'Marketing Site Refresh',
      description: 'Update homepage copy and add customer case studies.',
      status: 'completed',
      priority: 'low',
      progress: 100,
      dueDate: '2026-06-20',
      team: [
        { id: 'u-alex', name: 'Alex Morgan', initials: 'AM' },
        { id: 'u-dev', name: 'Dev Patel', initials: 'DP' },
      ],
      columnId: 'completed',
    },
    'proj-07': {
      id: 'proj-07',
      name: 'Onboarding Flow Optimization',
      description: 'Reduce time-to-value with guided setup and template libraries.',
      status: 'completed',
      priority: 'medium',
      progress: 100,
      dueDate: '2026-05-14',
      team: [
        { id: 'u-priya', name: 'Priya Sharma', initials: 'PS' },
      ],
      columnId: 'completed',
    },
    'proj-08': {
      id: 'proj-08',
      name: 'Infrastructure Hardening',
      description: 'SOC2 compliance, SSO, and audit logging for enterprise accounts.',
      status: 'completed',
      priority: 'high',
      progress: 100,
      dueDate: '2026-04-02',
      team: [
        { id: 'u-marcus', name: 'Marcus Chen', initials: 'MC' },
        { id: 'u-elena', name: 'Elena Petrova', initials: 'EP' },
      ],
      columnId: 'completed',
    },
  },
  columns: {
    pending: { id: 'pending', title: 'Planning', projectIds: ['proj-04', 'proj-05'] },
    'in-progress': { id: 'in-progress', title: 'Active Development', projectIds: ['proj-01', 'proj-02', 'proj-03'] },
    completed: { id: 'completed', title: 'Completed', projectIds: ['proj-06', 'proj-07', 'proj-08'] },
  },
  columnOrder: ['pending', 'in-progress', 'completed'],
};

export const demoProjectDetails: ProjectDetails = {
  id: 'proj-01',
  name: 'Website Redesign',
  domain: 'Software Engineering',
  startDate: '06/07/2026',
  dueDate: '12/09/2026',
  totalMembers: 3,
  status: 'ON GOING',
  stats: {
    daysLeft: 36,
    totalTasks: 28,
    comments: 47,
  },
  team: [
    { id: 'u-alex', name: 'Alex Morgan', email: 'alex@luminametrics.com', initials: 'AM' },
    { id: 'u-priya', name: 'Priya Sharma', email: 'priya@luminametrics.com', initials: 'PS' },
    { id: 'u-marcus', name: 'Marcus Chen', email: 'marcus@luminametrics.com', initials: 'MC' },
  ],
  milestones: [
    { id: 'ms-01', name: 'Design system & tokens', startDate: '06/07/2026', dueDate: '06/21/2026', endDate: '06/20/2026', status: 'COMPLETED' },
    { id: 'ms-02', name: 'Marketing homepage', startDate: '06/22/2026', dueDate: '07/15/2026', endDate: '07/14/2026', status: 'COMPLETED' },
    { id: 'ms-03', name: 'Pricing page rebuild', startDate: '07/16/2026', dueDate: '08/10/2026', endDate: '08/08/2026', status: 'COMPLETED' },
    { id: 'ms-04', name: 'Feature pages & animations', startDate: '08/11/2026', dueDate: '09/05/2026', status: 'IN PROGRESS' },
    { id: 'ms-05', name: 'SEO & performance audit', startDate: '09/06/2026', dueDate: '09/20/2026', status: 'BACKLOG' },
    { id: 'ms-06', name: 'QA & launch', startDate: '09/21/2026', dueDate: '10/02/2026', status: 'BACKLOG' },
  ],
};

// ---------------------------------------------------------------------------
// Team
// ---------------------------------------------------------------------------

export const demoTeamMembers: TeamMember[] = [
  { id: 'u-alex', name: 'Alex Morgan', title: 'Founder & CEO', role: 'ADMIN', status: 'Online', statusContext: 'Active now', initials: 'AM', accountStatus: 'active', lastActiveDate: '2026-08-07T09:30:00Z' },
  { id: 'u-priya', name: 'Priya Sharma', title: 'Head of Product', role: 'ADMIN', status: 'Online', statusContext: 'Active 2m ago', initials: 'PS', accountStatus: 'active', lastActiveDate: '2026-08-07T09:10:00Z' },
  { id: 'u-marcus', name: 'Marcus Chen', title: 'Engineering Lead', role: 'EDITOR', status: 'Away', statusContext: 'Away for 1h', initials: 'MC', accountStatus: 'active', lastActiveDate: '2026-08-07T07:45:00Z' },
  { id: 'u-sofia', name: 'Sofia Rodriguez', title: 'Product Designer', role: 'EDITOR', status: 'Offline', statusContext: 'Last seen yesterday', initials: 'SR', accountStatus: 'active', lastActiveDate: '2026-08-06T17:20:00Z' },
  { id: 'u-dev', name: 'Dev Patel', title: 'Full-Stack Engineer', role: 'EDITOR', status: 'Online', statusContext: 'Active 5m ago', initials: 'DP', accountStatus: 'active', lastActiveDate: '2026-08-07T08:55:00Z' },
  { id: 'u-elena', name: 'Elena Petrova', title: 'Data Analyst', role: 'VIEWER', status: 'Away', statusContext: 'Away for 30m', initials: 'EP', accountStatus: 'active', lastActiveDate: '2026-08-07T08:40:00Z' },
  { id: 'u-james', name: 'James Wilson', title: 'Marketing Manager', role: 'VIEWER', status: 'Offline', statusContext: 'Last seen 3 days ago', initials: 'JW', accountStatus: 'active', lastActiveDate: '2026-08-04T14:10:00Z' },
  { id: 'u-nadia', name: 'Nadia Khan', title: 'Customer Success', role: 'VIEWER', status: 'Online', statusContext: 'Active now', initials: 'NK', accountStatus: 'active', lastActiveDate: '2026-08-07T09:25:00Z' },
];

export const demoTeamActivity: ActivityItem[] = [
  { id: 'act-01', type: 'user_added', actor: 'Alex Morgan', action: 'added', target: 'Nadia Khan', timestamp: 'Just now' },
  { id: 'act-02', type: 'permissions_updated', actor: 'Priya Sharma', action: 'changed', target: "Sofia Rodriguez's role to Editor", timestamp: '2 hours ago' },
  { id: 'act-03', type: 'security_rotated', actor: 'Marcus Chen', action: 'rotated', target: 'API keys for production', timestamp: 'Yesterday' },
  { id: 'act-04', type: 'user_added', actor: 'Alex Morgan', action: 'added', target: 'James Wilson', timestamp: '3 days ago' },
  { id: 'act-05', type: 'account_deactivated', actor: 'Alex Morgan', action: 'deactivated', target: 'former vendor account', timestamp: '5 days ago' },
  { id: 'act-06', type: 'permissions_updated', actor: 'Elena Petrova', action: 'updated', target: 'viewer permissions for reports', timestamp: '1 week ago' },
];

// ---------------------------------------------------------------------------
// Notifications / API keys / Profile
// ---------------------------------------------------------------------------

export const demoNotifications = demoDashboardNotifications;

export interface DemoApiKey {
  id: string;
  name: string;
  keyPrefix: string;
  lastUsed: string | null;
  expiresAt: string | null;
  active: boolean;
  created: string;
}

export const demoApiKeys: DemoApiKey[] = [
  { id: 'key-01', name: 'Production - Analytics', keyPrefix: 'lm_live_a4f2...9c1d', lastUsed: '2026-08-07T08:12:00Z', expiresAt: '2026-09-07T00:00:00Z', active: true, created: '2026-05-14T10:00:00Z' },
  { id: 'key-02', name: 'Staging - Testing', keyPrefix: 'lm_live_77b1...e0a8', lastUsed: '2026-08-06T16:30:00Z', expiresAt: null, active: true, created: '2026-06-02T13:22:00Z' },
  { id: 'key-03', name: 'Mobile App', keyPrefix: 'lm_live_12c9...aa3f', lastUsed: null, expiresAt: null, active: false, created: '2026-03-18T09:00:00Z' },
];

export function createDemoApiKey(name: string): { key: DemoApiKey; fullKey: string } {
  const suffix = Math.random().toString(16).slice(2, 6);
  const fullKey = `lm_live_${Math.random().toString(16).slice(2, 18)}${suffix}`;
  return {
    key: {
      id: `key-${Date.now()}`,
      name: name.trim() || 'API Key',
      keyPrefix: `lm_live_${fullKey.slice(7, 11)}...${fullKey.slice(-4)}`,
      lastUsed: null,
      expiresAt: null,
      active: true,
      created: new Date().toISOString(),
    },
    fullKey,
  };
}

export const demoProfile = {
  fullName: DEMO_USER.name,
  email: DEMO_USER.email,
  jobTitle: DEMO_USER.jobTitle,
  bio: 'Building the analytics platform for modern SaaS teams. Previously at Dataflow and Meridian.',
  phoneNumber: '+1 (415) 555-0132',
  timezone: 'Pacific Time (PT) - UTC-8',
};
