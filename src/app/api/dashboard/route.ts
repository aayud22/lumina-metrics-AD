import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { DashboardData } from '@/types';

type DashboardRange = 'daily' | 'weekly' | 'monthly';

const RANGE_WINDOW: Record<DashboardRange, number> = {
  daily: 24 * 60 * 60 * 1000,
  weekly: 7 * 24 * 60 * 60 * 1000,
  monthly: 30 * 24 * 60 * 60 * 1000,
};

const DEVICE_FILLS: Record<string, string> = {
  desktop: '#a855f7',
  mobile: '#c084fc',
  tablet: '#e9d5ff',
};

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

function formatCurrency(value: number): string {
  return (
    '$' +
    value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

function formatDateShort(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatTimeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

interface AnalyticsEventRow {
  id: string;
  page_url: string;
  visitors: number;
  avg_time_seconds: number;
  goal_completion: number;
  device_type: string;
  recorded_at: string;
}

interface InvoiceRow {
  id: string;
  invoice_number: string;
  status: 'PAID' | 'REFUNDED' | 'PENDING';
  amount: number;
  billing_date: string;
  download_url: string | null;
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const rangeParam = request.nextUrl.searchParams.get('range') as DashboardRange | null;
    const range: DashboardRange = rangeParam && RANGE_WINDOW[rangeParam] ? rangeParam : 'monthly';

    let eventsQuery = supabase.from('analytics_events').select('*');
    eventsQuery = eventsQuery
      .gte('recorded_at', new Date(Date.now() - RANGE_WINDOW[range]).toISOString());
    const { data: eventsData } = await eventsQuery.order('recorded_at', { ascending: false });
    const events = (eventsData || []) as AnalyticsEventRow[];

    const { data: teamData } = await supabase
      .from('team_members')
      .select('id');

    const { data: invoicesData } = await supabase
      .from('invoices')
      .select('*')
      .eq('user_id', user.id)
      .order('billing_date', { ascending: false });
    const invoices = (invoicesData || []) as InvoiceRow[];

    const { data: subscription } = await supabase
      .from('subscriptions')
      .select('price, tier')
      .eq('user_id', user.id)
      .single();

    const { data: profile } = await supabase
      .from('profiles')
      .select('full_name, avatar_url, job_title')
      .eq('id', user.id)
      .single();

    const { data: notificationsData } = await supabase
      .from('notifications')
      .select('id, title, message, read, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(10);
    const notifications = notificationsData || [];

    // ---- KPIs (computed from real tables) ----
    const paidInvoices = invoices.filter((i) => i.status === 'PAID');
    const totalRevenue = paidInvoices.reduce((sum, i) => sum + Number(i.amount), 0);

    const now = new Date();
    const windowMs = RANGE_WINDOW[range];
    const currentRevenue = paidInvoices
      .filter((i) => now.getTime() - new Date(i.billing_date).getTime() <= windowMs)
      .reduce((sum, i) => sum + Number(i.amount), 0);
    const previousRevenue = paidInvoices
      .filter((i) => {
        const age = now.getTime() - new Date(i.billing_date).getTime();
        return age > windowMs && age <= windowMs * 2;
      })
      .reduce((sum, i) => sum + Number(i.amount), 0);
    const revenueChange =
      previousRevenue > 0
        ? Math.round(((currentRevenue - previousRevenue) / previousRevenue) * 1000) / 10
        : 0;

    const churnRate =
      invoices.length > 0
        ? Math.round((invoices.filter((i) => i.status === 'REFUNDED').length / invoices.length) * 1000) / 10
        : 0;

    const activeUsers = teamData?.length || 0;
    const avgSubscription = subscription?.price ? Number(subscription.price) : 0;

    const kpis = [
      {
        title: 'TOTAL REVENUE',
        value: formatCurrency(totalRevenue),
        change: revenueChange,
        changeType: revenueChange >= 0 ? ('increase' as const) : ('decrease' as const),
        icon: 'wallet',
      },
      {
        title: 'ACTIVE USERS',
        value: activeUsers.toLocaleString('en-US'),
        change: 0,
        changeType: 'increase' as const,
        icon: 'users',
      },
      {
        title: 'CHURN RATE',
        value: `${churnRate.toFixed(2)}%`,
        change: 0,
        changeType: 'decrease' as const,
        icon: 'churn',
      },
      {
        title: 'AVG. SUBSCRIPTION',
        value: formatCurrency(avgSubscription),
        change: 0,
        changeType: 'increase' as const,
        icon: 'subscription',
      },
    ];

    // ---- Revenue trend / bar (grouped by month from invoices) ----
    const revenueByMonth = new Map<number, number>();
    for (const inv of invoices) {
      const monthIdx = new Date(inv.billing_date).getMonth();
      revenueByMonth.set(monthIdx, (revenueByMonth.get(monthIdx) || 0) + Number(inv.amount));
    }
    const revenueTrend = [...revenueByMonth.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([monthIdx, value]) => ({ date: MONTHS[monthIdx], value }));
    const revenueBar = [...revenueTrend];

    // ---- User growth (grouped by month from analytics events) ----
    const growthByMonth = new Map<number, { value: number; new: number }>();
    for (const e of events) {
      const monthIdx = new Date(e.recorded_at).getMonth();
      const current = growthByMonth.get(monthIdx) || { value: 0, new: 0 };
      current.value += e.visitors;
      current.new += e.visitors;
      growthByMonth.set(monthIdx, current);
    }
    const userGrowth = [...growthByMonth.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([monthIdx, d]) => ({
        date: MONTHS[monthIdx],
        value: d.value,
        new: d.new,
        returning: 0,
      }));

    // ---- Device distribution (from analytics events) ----
    const deviceCounts = new Map<string, number>();
    let totalVisitors = 0;
    for (const e of events) {
      totalVisitors += e.visitors;
      deviceCounts.set(e.device_type, (deviceCounts.get(e.device_type) || 0) + e.visitors);
    }
    const deviceDistribution =
      totalVisitors > 0
        ? [...deviceCounts.entries()]
            .map(([name, value]) => ({
              name: name.charAt(0).toUpperCase() + name.slice(1),
              value: Math.round((value / totalVisitors) * 1000) / 10,
              fill: DEVICE_FILLS[name] || '#a855f7',
            }))
            .sort((a, b) => b.value - a.value)
        : [];

    // ---- Recent activity (from invoices) ----
    const planName =
      subscription?.tier === 'ENTERPRISE'
        ? 'Enterprise'
        : subscription?.tier === 'PRO'
          ? 'Pro'
          : 'Starter';
    const displayName =
      profile?.full_name || user.email?.split('@')[0] || 'User';
    const initials = displayName
      .split(' ')
      .map((part: string) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const recentActivity = invoices.slice(0, 15).map((inv) => {
      const status =
        inv.status === 'PAID'
          ? ('Successful' as const)
          : inv.status === 'PENDING'
            ? ('Pending' as const)
            : ('Failed' as const);
      return {
        id: inv.id,
        customer: {
          name: displayName,
          email: user.email || '',
          initials,
        },
        plan: planName,
        amount: formatCurrency(Math.abs(Number(inv.amount))),
        date: formatDateShort(inv.billing_date),
        status,
      };
    });

    const dashboardData: DashboardData = {
      kpis,
      revenueTrend,
      revenueBar,
      userGrowth,
      deviceDistribution,
      recentActivity,
    };

    return NextResponse.json({
      user: profile
        ? {
            name: profile.full_name || displayName,
            email: user.email,
            avatarUrl: profile.avatar_url,
            jobTitle: profile.job_title,
          }
        : { name: displayName, email: user.email },
      notifications: notifications.map((n) => ({
        id: n.id,
        title: n.title,
        message: n.message,
        time: formatTimeAgo(n.created_at),
        read: n.read,
      })),
      dashboard: dashboardData,
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
