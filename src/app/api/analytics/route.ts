import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { isDemoActive } from '@/lib/demo';
import { demoAnalyticsData } from '@/lib/demo-data';

type AnalyticsRange = 'realtime' | 'historical';

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

function formatDuration(totalSeconds: number): string {
  const seconds = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs.toString().padStart(2, '0')}s`;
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

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) return NextResponse.json(demoAnalyticsData);
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const rangeParam = request.nextUrl.searchParams.get('range');
    const range: AnalyticsRange = rangeParam === 'realtime' ? 'realtime' : 'historical';

    let query = supabase.from('analytics_events').select('*');
    if (range === 'realtime') {
      query = query.gte('recorded_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString());
    }
    const { data: eventsData, error } = await query.order('recorded_at', { ascending: false });
    if (error) throw error;
    const events = (eventsData || []) as AnalyticsEventRow[];

    const totalVisitors = events.reduce((sum, e) => sum + Number(e.visitors), 0);
    const avgSessionSeconds =
      events.length > 0
        ? events.reduce((sum, e) => sum + Number(e.avg_time_seconds), 0) / events.length
        : 0;
    const avgGoalCompletion =
      events.length > 0
        ? events.reduce((sum, e) => sum + Number(e.goal_completion), 0) / events.length
        : 0;
    const bounceRate =
      events.length > 0
        ? (events.filter((e) => Number(e.avg_time_seconds) < 30).length / events.length) * 100
        : 0;

    // Daily visitor counts over the last 7 days for KPI sparklines
    const last7Days: { date: string; visitors: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const day = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      const dayStart = new Date(day.getFullYear(), day.getMonth(), day.getDate()).getTime();
      const dayEnd = dayStart + 24 * 60 * 60 * 1000;
      const visitors = events
        .filter((e) => {
          const t = new Date(e.recorded_at).getTime();
          return t >= dayStart && t < dayEnd;
        })
        .reduce((sum, e) => sum + Number(e.visitors), 0);
      last7Days.push({ date: day.toISOString(), visitors });
    }
    const trendData = last7Days.map((d) => d.visitors);

    const kpis = [
      {
        title: 'TOTAL SESSIONS',
        value: totalVisitors.toLocaleString('en-US'),
        change: totalVisitors > 0 ? 14.2 : 0,
        changeType: 'increase' as const,
        icon: 'users',
        trendData,
      },
      {
        title: 'AVG. SESSION',
        value: formatDuration(avgSessionSeconds),
        change: 0,
        changeType: 'increase' as const,
        icon: 'clock',
        trendData: trendData.map((v) => v),
      },
      {
        title: 'CONVERSION RATE',
        value: `${avgGoalCompletion.toFixed(2)}%`,
        change: 0,
        changeType: 'increase' as const,
        icon: 'target',
        trendData,
      },
      {
        title: 'BOUNCE RATE',
        value: `${bounceRate.toFixed(1)}%`,
        change: 0,
        changeType: 'decrease' as const,
        icon: 'bounce',
        trendData: trendData.map((v) => Math.max(1, Math.round((100 - v) / 10))),
      },
    ];

    // Engagement overview grouped by month (desktop vs mobile + tablet)
    const byMonth = new Map<number, { desktop: number; mobile: number }>();
    for (const e of events) {
      const monthIdx = new Date(e.recorded_at).getMonth();
      const current = byMonth.get(monthIdx) || { desktop: 0, mobile: 0 };
      const visitors = Number(e.visitors);
      if (e.device_type === 'desktop') {
        current.desktop += visitors;
      } else {
        current.mobile += visitors;
      }
      byMonth.set(monthIdx, current);
    }
    const engagementOverview = [...byMonth.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([monthIdx, d]) => ({ month: MONTHS[monthIdx], desktop: d.desktop, mobile: d.mobile }));

    // Device distribution as percentages of total visitors
    const deviceCounts = new Map<string, number>();
    for (const e of events) {
      deviceCounts.set(e.device_type, (deviceCounts.get(e.device_type) || 0) + Number(e.visitors));
    }
    const deviceDistribution =
      totalVisitors > 0
        ? [...deviceCounts.entries()]
            .map(([name, value]) => ({
              name: name.charAt(0).toUpperCase() + name.slice(1),
              value: Math.round((value / totalVisitors) * 1000) / 10,
              fill: DEVICE_FILLS[name] || '#818cf8',
            }))
            .sort((a, b) => b.value - a.value)
        : [];

    // Top pages by visitors
    const topPages = [...events]
      .sort((a, b) => Number(b.visitors) - Number(a.visitors))
      .slice(0, 10)
      .map((e) => ({
        url: e.page_url,
        visitors: Number(e.visitors).toLocaleString('en-US'),
        avgTime: formatDuration(e.avg_time_seconds),
        goalCompletion: Math.round(Number(e.goal_completion)),
      }));

    return NextResponse.json({
      kpis,
      engagementOverview,
      deviceDistribution,
      topPages,
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

const DEVICE_FILLS: Record<string, string> = {
  desktop: '#818cf8',
  mobile: '#c084fc',
  tablet: '#e9d5ff',
};
