import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: events } = await supabase
      .from('analytics_events')
      .select('*')
      .order('recorded_at', { ascending: false });

    const topPages = (events || []).slice(0, 10).map((e) => ({
      url: e.page_url,
      visitors: e.visitors.toLocaleString('en-US'),
      avgTime: `${Math.floor(e.avg_time_seconds / 60)}m ${e.avg_time_seconds % 60}s`,
      goalCompletion: e.goal_completion,
    }));

    const deviceDistribution = [
      { name: 'Desktop', value: 62.4, fill: '#818cf8' },
      { name: 'Mobile', value: 28.1, fill: '#c084fc' },
      { name: 'Tablet', value: 9.5, fill: '#e9d5ff' },
    ];

    const totalVisitors = (events || []).reduce((sum, e) => sum + e.visitors, 0);
    const avgSessionTime = Math.round(
      (events || []).reduce((sum, e) => sum + e.avg_time_seconds, 0) / Math.max((events || []).length, 1)
    );

    return NextResponse.json({
      kpis: [
        {
          title: 'TOTAL SESSIONS',
          value: totalVisitors.toLocaleString('en-US'),
          change: 14.2,
          changeType: 'increase',
          icon: 'users',
          trendData: [4, 5, 6, 4, 7, 8, 9],
        },
        {
          title: 'AVG. SESSION',
          value: `${Math.floor(avgSessionTime / 60)}m ${avgSessionTime % 60}s`,
          change: 0,
          changeType: 'increase',
          icon: 'clock',
          trendData: [6, 5, 5, 6, 5, 7, 8],
        },
        {
          title: 'CONVERSION RATE',
          value: '3.42%',
          change: 3.1,
          changeType: 'increase',
          icon: 'target',
          trendData: [2, 3, 4, 3, 5, 6, 7],
        },
        {
          title: 'BOUNCE RATE',
          value: '24.8%',
          change: -0.8,
          changeType: 'decrease',
          icon: 'bounce',
          trendData: [8, 7, 7, 6, 6, 5, 4],
        },
      ],
      engagementOverview: [
        { month: 'Jan', desktop: 18000, mobile: 8000 },
        { month: 'Feb', desktop: 20000, mobile: 10000 },
        { month: 'Mar', desktop: 22000, mobile: 9000 },
        { month: 'Apr', desktop: 19000, mobile: 11000 },
        { month: 'May', desktop: 35000, mobile: 15000 },
        { month: 'Jun', desktop: 55000, mobile: 32000 },
        { month: 'Jul', desktop: 50000, mobile: 40000 },
        { month: 'Aug', desktop: 30000, mobile: 18000 },
        { month: 'Sep', desktop: 50000, mobile: 20000 },
        { month: 'Oct', desktop: 85000, mobile: 55000 },
        { month: 'Nov', desktop: 95000, mobile: 45000 },
        { month: 'Dec', desktop: 45000, mobile: 28000 },
      ],
      deviceDistribution,
      topPages,
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
