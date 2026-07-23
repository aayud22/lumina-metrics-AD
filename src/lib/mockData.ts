import { DashboardData, AnalyticsData, TopPageItem } from '@/types';

export const getDashboardData = (
  timeRange: 'Daily' | 'Weekly' | 'Monthly'
): DashboardData => {
  const multiplier =
    timeRange === 'Daily' ? 1 : timeRange === 'Weekly' ? 7 : 30;

  const generateTransactions = () => {
    const baseTx = [
      {
        id: '1',
        customer: {
          name: 'James Dalton',
          email: 'james@example.com',
          initials: 'JD',
        },
        plan: 'Enterprise',
        amount: '$1,200.00',
        status: 'Successful' as const,
      },
      {
        id: '2',
        customer: {
          name: 'Sarah Lopez',
          email: 'sarah.l@saas.io',
          initials: 'SL',
        },
        plan: 'Pro',
        amount: '$299.00',
        status: 'Successful' as const,
      },
      {
        id: '3',
        customer: {
          name: 'Marcus Knight',
          email: 'm.knight@tech.com',
          initials: 'MK',
        },
        plan: 'Starter',
        amount: '$49.00',
        status: 'Pending' as const,
      },
      {
        id: '4',
        customer: {
          name: 'Emma Watson',
          email: 'emma@studio.net',
          initials: 'EW',
        },
        plan: 'Enterprise',
        amount: '$1,200.00',
        status: 'Failed' as const,
      },
      {
        id: '5',
        customer: {
          name: 'David Kim',
          email: 'dkim@startup.co',
          initials: 'DK',
        },
        plan: 'Pro',
        amount: '$299.00',
        status: 'Successful' as const,
      },
      {
        id: '6',
        customer: {
          name: 'Lisa Chen',
          email: 'lchen@corp.com',
          initials: 'LC',
        },
        plan: 'Enterprise',
        amount: '$1,200.00',
        status: 'Pending' as const,
      },
      {
        id: '7',
        customer: { name: 'Tom Hardy', email: 'tom@hardy.co', initials: 'TH' },
        plan: 'Starter',
        amount: '$49.00',
        status: 'Successful' as const,
      },
      {
        id: '8',
        customer: {
          name: 'Nina Simone',
          email: 'nina@jazz.net',
          initials: 'NS',
        },
        plan: 'Pro',
        amount: '$299.00',
        status: 'Failed' as const,
      },
      {
        id: '9',
        customer: {
          name: 'Paul Graham',
          email: 'pg@ycombinator.com',
          initials: 'PG',
        },
        plan: 'Enterprise',
        amount: '$1,200.00',
        status: 'Successful' as const,
      },
      {
        id: '10',
        customer: {
          name: 'Jane Austin',
          email: 'jane@books.org',
          initials: 'JA',
        },
        plan: 'Starter',
        amount: '$49.00',
        status: 'Pending' as const,
      },
      {
        id: '11',
        customer: { name: 'Elon Musk', email: 'elon@x.com', initials: 'EM' },
        plan: 'Enterprise',
        amount: '$1,200.00',
        status: 'Successful' as const,
      },
      {
        id: '12',
        customer: {
          name: 'Bill Gates',
          email: 'bill@gates.fnd',
          initials: 'BG',
        },
        plan: 'Pro',
        amount: '$299.00',
        status: 'Successful' as const,
      },
      {
        id: '13',
        customer: {
          name: 'Steve Jobs',
          email: 'steve@apple.com',
          initials: 'SJ',
        },
        plan: 'Enterprise',
        amount: '$1,200.00',
        status: 'Failed' as const,
      },
      {
        id: '14',
        customer: { name: 'Tim Cook', email: 'tim@apple.com', initials: 'TC' },
        plan: 'Pro',
        amount: '$299.00',
        status: 'Successful' as const,
      },
      {
        id: '15',
        customer: {
          name: 'Sheryl S.',
          email: 'sheryl@meta.com',
          initials: 'SS',
        },
        plan: 'Starter',
        amount: '$49.00',
        status: 'Successful' as const,
      },
    ];

    // Adjust dates slightly based on index
    return baseTx.map((tx, index) => {
      const d = new Date(2023, 9, 24);
      d.setDate(d.getDate() - index);
      return {
        ...tx,
        date: d.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      };
    });
  };

  return {
    kpis: [
      {
        title: 'TOTAL REVENUE',
        value:
          '$' +
          (432904.0 * (multiplier / 30)).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
        change: 12.5,
        changeType: 'increase',
        icon: 'wallet',
      },
      {
        title: 'ACTIVE USERS',
        value: Math.round(24512 * (multiplier / 30)).toLocaleString('en-US'),
        change: 8.2,
        changeType: 'increase',
        icon: 'users',
      },
      {
        title: 'CHURN RATE',
        value: '1.24%',
        change: -0.4,
        changeType: 'decrease',
        icon: 'churn',
      },
      {
        title: 'AVG. SUBSCRIPTION',
        value: '$84.50',
        change: 14.1,
        changeType: 'increase',
        icon: 'subscription',
      },
    ],

    revenueTrend: [
      { date: 'Jan', value: 45000 * multiplier },
      { date: 'Feb', value: 52000 * multiplier },
      { date: 'Mar', value: 48000 * multiplier },
      { date: 'Apr', value: 61000 * multiplier },
      { date: 'May', value: 58000 * multiplier },
      { date: 'Jun', value: 72000 * multiplier },
      { date: 'Jul', value: 69000 * multiplier },
      { date: 'Aug', value: 85000 * multiplier },
    ],

    revenueBar: [
      { date: 'Mon', value: 1200 * multiplier },
      { date: 'Tue', value: 2100 * multiplier },
      { date: 'Wed', value: 800 * multiplier },
      { date: 'Thu', value: 1600 * multiplier },
      { date: 'Fri', value: 2400 * multiplier },
      { date: 'Sat', value: 3200 * multiplier },
    ],

    userGrowth: [
      {
        date: 'Jan',
        value: 4600,
        new: 1200 * multiplier,
        returning: 3400 * multiplier,
      },
      {
        date: 'Feb',
        value: 5100,
        new: 1450 * multiplier,
        returning: 3650 * multiplier,
      },
      {
        date: 'Mar',
        value: 5210,
        new: 1320 * multiplier,
        returning: 3890 * multiplier,
      },
      {
        date: 'Apr',
        value: 5700,
        new: 1600 * multiplier,
        returning: 4100 * multiplier,
      },
      {
        date: 'May',
        value: 6100,
        new: 1800 * multiplier,
        returning: 4300 * multiplier,
      },
      {
        date: 'Jun',
        value: 6900,
        new: 2100 * multiplier,
        returning: 4800 * multiplier,
      },
      {
        date: 'Jul',
        value: 6550,
        new: 1950 * multiplier,
        returning: 4600 * multiplier,
      },
      {
        date: 'Aug',
        value: 7500,
        new: 2400 * multiplier,
        returning: 5100 * multiplier,
      },
    ],

    deviceDistribution: [
      { name: 'Desktop', value: 62.4, fill: '#a855f7' },
      { name: 'Mobile', value: 28.1, fill: '#c084fc' },
      { name: 'Tablet', value: 9.5, fill: '#e9d5ff' },
    ],

    recentActivity: generateTransactions(),
  };
};

export const mockProjects = [
  {
    id: 'PROJ-101',
    name: 'Redesign Landing Page',
    status: 'in-progress',
    progress: 65,
    team: ['AR', 'JD', 'MK'],
  },
  {
    id: 'PROJ-102',
    name: 'Stripe API Integration',
    status: 'completed',
    progress: 100,
    team: ['JD', 'TS'],
  },
  {
    id: 'PROJ-103',
    name: 'User Authentication V2',
    status: 'in-progress',
    progress: 30,
    team: ['MK'],
  },
  {
    id: 'PROJ-104',
    name: 'Mobile App Wireframes',
    status: 'pending',
    progress: 0,
    team: ['AR', 'TS'],
  },
];

export const mockTeamMembers = [
  {
    id: 1,
    name: 'Alex Reyes',
    role: 'Admin',
    email: 'alex@example.com',
    initials: 'AR',
  },
  {
    id: 2,
    name: 'Jane Doe',
    role: 'Editor',
    email: 'jane@example.com',
    initials: 'JD',
  },
  {
    id: 3,
    name: 'Mike Kramer',
    role: 'Viewer',
    email: 'mike@example.com',
    initials: 'MK',
  },
  {
    id: 4,
    name: 'Tom Smith',
    role: 'Editor',
    email: 'tom@example.com',
    initials: 'TS',
  },
];

export type MockNotification = {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
};

export const mockNotifications: MockNotification[] = [
  {
    id: '1',
    title: 'New User Registered',
    message: 'Alice Johnson just signed up.',
    time: '5m ago',
    read: false,
  },
  {
    id: '2',
    title: 'Project Completed',
    message: 'The Stripe API Integration is marked as completed.',
    time: '2h ago',
    read: false,
  },
  {
    id: '3',
    title: 'Server Alert',
    message: 'High CPU usage detected on Node 3.',
    time: '1d ago',
    read: true,
  },
];

export const getAnalyticsData = (
  timeRange: 'Real-time' | 'Historical'
): AnalyticsData => {
  const multiplier = timeRange === 'Real-time' ? 1 : 15;

  return {
    kpis: [
      {
        title: 'TOTAL SESSIONS',
        value: (1284902 * multiplier).toLocaleString('en-US'),
        change: 14.2,
        changeType: 'increase',
        icon: 'users',
        trendData: [4, 5, 6, 4, 7, 8, 9],
      },
      {
        title: 'AVG. SESSION',
        value: '4m 32s',
        change: 0,
        changeType: 'increase',
        icon: 'clock',
        trendData: [6, 5, 5, 6, 5, 7, 8],
      },
      {
        title: 'CONVERSION RATE',
        value: (3.42 * (multiplier === 1 ? 1 : 1.1)).toFixed(2) + '%',
        change: 3.1,
        changeType: 'increase',
        icon: 'target',
        trendData: [2, 3, 4, 3, 5, 6, 7],
      },
      {
        title: 'BOUNCE RATE',
        value: (24.8 * (multiplier === 1 ? 1 : 0.9)).toFixed(1) + '%',
        change: -0.8,
        changeType: 'decrease',
        icon: 'bounce',
        trendData: [8, 7, 7, 6, 6, 5, 4],
      },
    ],
    engagementOverview: [
      { month: 'Jan', desktop: 18000 * multiplier, mobile: 8000 * multiplier },
      { month: 'Feb', desktop: 20000 * multiplier, mobile: 10000 * multiplier },
      { month: 'Mar', desktop: 22000 * multiplier, mobile: 9000 * multiplier },
      { month: 'Apr', desktop: 19000 * multiplier, mobile: 11000 * multiplier },
      { month: 'May', desktop: 35000 * multiplier, mobile: 15000 * multiplier },
      { month: 'Jun', desktop: 55000 * multiplier, mobile: 32000 * multiplier },
      { month: 'Jul', desktop: 50000 * multiplier, mobile: 40000 * multiplier },
      { month: 'Aug', desktop: 30000 * multiplier, mobile: 18000 * multiplier },
      { month: 'Sep', desktop: 50000 * multiplier, mobile: 20000 * multiplier },
      { month: 'Oct', desktop: 85000 * multiplier, mobile: 55000 * multiplier },
      { month: 'Nov', desktop: 95000 * multiplier, mobile: 45000 * multiplier },
      { month: 'Dec', desktop: 45000 * multiplier, mobile: 28000 * multiplier },
    ],
    deviceDistribution: [
      { name: 'Desktop', value: 62.4, fill: '#818cf8' },
      { name: 'Mobile', value: 28.1, fill: '#c084fc' },
      { name: 'Tablet', value: 9.5, fill: '#e9d5ff' },
    ],
    topPages: [
      {
        url: '/dashboard/analytics/overview',
        visitors: (42904 * multiplier).toLocaleString('en-US'),
        avgTime: '5m 12s',
        goalCompletion: 85,
      },
      {
        url: '/products/enterprise-plan',
        visitors: (31042 * multiplier).toLocaleString('en-US'),
        avgTime: '3m 45s',
        goalCompletion: 62,
      },
      {
        url: '/features/collaboration-tools',
        visitors: (28109 * multiplier).toLocaleString('en-US'),
        avgTime: '4m 02s',
        goalCompletion: 45,
      },
      {
        url: '/blog/ai-future-of-analytics',
        visitors: (19450 * multiplier).toLocaleString('en-US'),
        avgTime: '6m 22s',
        goalCompletion: 30,
      },
    ],
  };
};

export const getDetailedPagesData = (
  timeRange: 'Real-time' | 'Historical'
): TopPageItem[] => {
  const multiplier = timeRange === 'Real-time' ? 1 : 15;
  const basePath = [
    '/dashboard',
    '/products',
    '/features',
    '/blog',
    '/pricing',
    '/about',
    '/contact',
    '/support',
    '/docs',
    '/api',
  ];

  const subPaths = [
    'overview',
    'enterprise-plan',
    'collaboration-tools',
    'ai-future-of-analytics',
    'getting-started',
    'authentication',
    'webhooks',
    'security',
    'terms-of-service',
    'privacy-policy',
  ];

  const data: TopPageItem[] = [];
  let visitorsCounter = 45000;

  for (let i = 0; i < 35; i++) {
    const b = basePath[i % basePath.length];
    const s = subPaths[(i * 3) % subPaths.length];
    const url = `${b}/${s}${i > 10 ? `-${i}` : ''}`;

    // Deterministic pseudo-random time
    const mins = ((i * 7) % 8) + 1;
    const secs = (i * 23) % 60;
    const avgTime = `${mins}m ${secs.toString().padStart(2, '0')}s`;

    // Deterministic pseudo-random goal completion
    const goalCompletion = Math.max(
      10,
      Math.floor(85 - i * 1.5 + (((i * 11) % 10) - 5))
    );

    data.push({
      url,
      visitors: (visitorsCounter * multiplier).toLocaleString('en-US'),
      avgTime,
      goalCompletion: Math.min(100, Math.round(goalCompletion)),
    });

    visitorsCounter = Math.floor(visitorsCounter * 0.92); // decreasing curve
  }

  return data;
};
