export interface KPIMetric {
  title: string;
  value: string | number;
  change: number;
  changeType: 'increase' | 'decrease';
  period?: string;
  icon?: string;
  trendData?: number[];
  planMix?: Array<{ label: string; percentage: number }>;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  [key: string]: unknown;
}

export interface TransactionItem {
  id: string;
  customer: {
    name: string;
    email: string;
    initials: string;
  };
  plan: string;
  amount: string;
  date: string;
  status: 'Successful' | 'Pending' | 'Failed';
}

export interface DashboardData {
  kpis: KPIMetric[];
  revenueTrend: ChartDataPoint[];
  revenueBar: ChartDataPoint[];
  userGrowth: ChartDataPoint[];
  deviceDistribution: Array<{
    name: string;
    value: number;
    fill: string;
  }>;
  recentActivity: TransactionItem[];
}

export interface TopPageItem {
  url: string;
  visitors: string | number;
  avgTime: string;
  goalCompletion: number;
}

export interface AnalyticsData {
  kpis: KPIMetric[];
  engagementOverview: Array<{
    month: string;
    desktop: number;
    mobile: number;
  }>;
  deviceDistribution: Array<{
    name: string;
    value: number;
    fill: string;
  }>;
  topPages: TopPageItem[];
}
