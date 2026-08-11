import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { TopPageItem } from '@/types';
import { isDemoActive } from '@/lib/demo';
import { demoPerformingPages } from '@/lib/demo-data';

type AnalyticsRange = 'realtime' | 'historical';

function formatDuration(totalSeconds: number): string {
  const seconds = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs.toString().padStart(2, '0')}s`;
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) return NextResponse.json(demoPerformingPages);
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

    const pages: TopPageItem[] = (eventsData || []).map((e) => ({
      url: e.page_url,
      visitors: Number(e.visitors).toLocaleString('en-US'),
      avgTime: formatDuration(e.avg_time_seconds),
      goalCompletion: Math.round(Number(e.goal_completion)),
    }));

    return NextResponse.json(pages);
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
