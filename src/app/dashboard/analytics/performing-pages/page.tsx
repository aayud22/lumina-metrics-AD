'use client';

import { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import { Button, ErrorState, Tooltip } from '@/components/ui';
import { FullPagesTable } from '@/components/analytics';
import { DashboardSkeleton } from '@/components/dashboard/skeletons';
import type { TopPageItem } from '@/types';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

const PerformingPagesScreen = () => {
  const [timeRange, setTimeRange] = useState<'Real-time' | 'Historical'>(
    'Historical'
  );
  const [data, setData] = useState<TopPageItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const range = timeRange === 'Real-time' ? 'realtime' : 'historical';
    fetch(`${API_ENDPOINTS.analyticsPerformingPages}?range=${range}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load performing pages');
        return res.json();
      })
      .then((fetched) => {
        if (!cancelled) setData(fetched as TopPageItem[]);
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
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Performing Pages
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
          <Tooltip content="No data available to export" disabled={data && data.length > 0}>
            <Button
              variant="outline"
              disabled={!(data && data.length > 0)}
              className="gap-2 rounded-xl shadow-sm border-border bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary transition-colors disabled:opacity-50 disabled:pointer-events-none"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export CSV</span>
            </Button>
          </Tooltip>
        </div>
      </div>

      {hasError ? (
        <div className="bg-card rounded-2xl border border-border shadow-sm">
          <ErrorState
            title="Failed to load performing pages"
            description="We could not load this data. Please try again."
            onRetry={() => {
              setIsLoading(true);
              setHasError(false);
              const range = timeRange === 'Real-time' ? 'realtime' : 'historical';
              fetch(`${API_ENDPOINTS.analyticsPerformingPages}?range=${range}`)
                .then((res) => {
                  if (!res.ok) throw new Error('Failed to load performing pages');
                  return res.json();
                })
                .then((fetched) => setData(fetched as TopPageItem[]))
                .catch(() => setHasError(true))
                .finally(() => setIsLoading(false));
            }}
          />
        </div>
      ) : (
        <div className="w-full">
          <FullPagesTable data={data} />
        </div>
      )}
    </div>
  );
};

export default PerformingPagesScreen;
