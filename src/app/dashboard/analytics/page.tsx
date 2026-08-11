'use client';

import { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import { Button, ErrorState, Tooltip } from '@/components/ui';
import { KPICard } from '@/components/dashboard/KPICard';
import { AnalyticsSkeleton } from '@/components/dashboard/skeletons';
import {
  EngagementChart,
  TopPagesTable,
  AnalyticsDeviceChart,
} from '@/components/analytics';
import type { AnalyticsData } from '@/types';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

const AnalyticsPage = () => {
  const [timeRange, setTimeRange] = useState<'Real-time' | 'Historical'>(
    'Real-time'
  );
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const range = timeRange === 'Real-time' ? 'realtime' : 'historical';
    fetch(`${API_ENDPOINTS.analytics}?range=${range}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load analytics');
        return res.json();
      })
      .then((fetched) => {
        if (!cancelled) setData(fetched as AnalyticsData);
      })
      .catch(() => {
        if (!cancelled) setHasError(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => { cancelled = true; };
  }, [timeRange]);

  const changeRange = (next: 'Real-time' | 'Historical') => {
    setIsLoading(true);
    setHasError(false);
    setTimeRange(next);
  };

  if (isLoading) {
    return <AnalyticsSkeleton />;
  }

  if (hasError || !data) {
    return (
      <div className="space-y-6 pb-10">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Performance Analytics
        </h1>
        <div className="bg-card rounded-2xl border border-border shadow-sm">
          <ErrorState
            title="Failed to load analytics"
            description="We could not load your analytics data. Please try again."
            onRetry={() => {
              setIsLoading(true);
              setHasError(false);
              const range = timeRange === 'Real-time' ? 'realtime' : 'historical';
              fetch(`${API_ENDPOINTS.analytics}?range=${range}`)
                .then((res) => {
                  if (!res.ok) throw new Error('Failed to load analytics');
                  return res.json();
                })
                .then((fetched) => setData(fetched as AnalyticsData))
                .catch(() => setHasError(true))
                .finally(() => setIsLoading(false));
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Performance Analytics
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-card border border-border p-1 rounded-xl shadow-sm">
            <Button
              variant="ghost"
              onClick={() => changeRange('Real-time')}
              className={`px-4 py-1.5 h-auto text-sm font-medium rounded-lg transition-all ${
                timeRange === 'Real-time'
                  ? 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              Real-time
            </Button>
            <Button
              variant="ghost"
              onClick={() => changeRange('Historical')}
              className={`px-4 py-1.5 h-auto text-sm font-medium rounded-lg transition-all ${
                timeRange === 'Historical'
                  ? 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              Historical
            </Button>
          </div>
          <Tooltip content="No data available to export" disabled={data.topPages.length > 0 || data.engagementOverview.length > 0}>
            <Button
              variant="outline"
              disabled={!(data.topPages.length > 0 || data.engagementOverview.length > 0)}
              className="gap-2 rounded-xl shadow-sm border-border bg-primary/10 text-primary hover:bg-primary/20 border-transparent hover:text-primary transition-colors disabled:opacity-50 disabled:pointer-events-none"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export CSV</span>
            </Button>
          </Tooltip>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.kpis.map((kpi, index) => (
          <KPICard
            key={index}
            title={kpi.title}
            value={kpi.value}
            trend={{
              value: kpi.change,
              isPositive: kpi.changeType === 'increase',
            }}
            icon={kpi.icon}
          >
            {kpi.trendData && (
              <div className="flex items-end gap-1 h-8 mt-2 opacity-80">
                {kpi.trendData.map((val, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-sm ${
                      kpi.changeType === 'increase'
                        ? 'bg-primary'
                        : 'bg-destructive/60'
                    }`}
                    style={{
                      height: `${(val / Math.max(...(kpi.trendData || []))) * 100}%`,
                      opacity: 0.4 + (i / (kpi.trendData?.length || 1)) * 0.6,
                    }}
                  />
                ))}
              </div>
            )}
          </KPICard>
        ))}
      </div>

      <div className="w-full h-100 mb-6">
        <EngagementChart data={data.engagementOverview} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 min-h-100">
          <AnalyticsDeviceChart data={data.deviceDistribution} />
        </div>
        <div className="lg:col-span-8 min-h-100">
          <TopPagesTable pages={data.topPages} />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
