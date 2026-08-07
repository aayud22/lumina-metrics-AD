'use client';

import { useState, useEffect } from 'react';
import { Button, ErrorState } from '@/components/ui';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ActivityTable } from '@/components/dashboard/ActivityTable';
import { KPICard, RevenueChart, UserGrowthChart } from '@/components/dashboard';
import { DashboardSkeleton } from '@/components/dashboard/skeletons';
import type { DashboardData } from '@/types';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

const DashboardPage = () => {
  const [timeRange, setTimeRange] = useState<'Daily' | 'Weekly' | 'Monthly'>(
    'Daily'
  );
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const range = timeRange.toLowerCase();
    fetch(`${API_ENDPOINTS.dashboard}?range=${range}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load dashboard');
        return res.json();
      })
      .then((data) => {
        if (!cancelled && data?.dashboard) setDashboardData(data.dashboard);
      })
      .catch(() => {
        if (!cancelled) setHasError(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => { cancelled = true; };
  }, [timeRange]);

  const changeRange = (next: 'Daily' | 'Weekly' | 'Monthly') => {
    setIsLoading(true);
    setHasError(false);
    setTimeRange(next);
  };

  const loadDashboard = () => {
    setIsLoading(true);
    setHasError(false);
    const range = timeRange.toLowerCase();
    fetch(`${API_ENDPOINTS.dashboard}?range=${range}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load dashboard');
        return res.json();
      })
      .then((data) => {
        if (data?.dashboard) setDashboardData(data.dashboard);
        setIsLoading(false);
      })
      .catch(() => {
        setHasError(true);
        setIsLoading(false);
      });
  };

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (hasError || !dashboardData) {
    return (
      <div className="space-y-6 pb-10">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Dashboard Overview
        </h1>
        <div className="bg-card rounded-2xl border border-border shadow-sm">
          <ErrorState
            title="Failed to load dashboard"
            description="We could not load your dashboard data. Please try again."
            onRetry={loadDashboard}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Dashboard Overview
          </h1>
        </div>

        {/* Segmented Control */}
        <div className="flex bg-muted/30 p-1 rounded-xl border border-border/50 backdrop-blur-sm self-start sm:self-auto">
          <Button
            size="sm"
            onClick={() => changeRange('Daily')}
            variant={timeRange === 'Daily' ? 'secondary' : 'ghost'}
            className={`rounded-lg ${timeRange === 'Daily' ? 'shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Daily
          </Button>
          <Button
            size="sm"
            onClick={() => changeRange('Weekly')}
            variant={timeRange === 'Weekly' ? 'secondary' : 'ghost'}
            className={`rounded-lg ${timeRange === 'Weekly' ? 'shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Weekly
          </Button>
          <Button
            size="sm"
            onClick={() => changeRange('Monthly')}
            variant={timeRange === 'Monthly' ? 'secondary' : 'ghost'}
            className={`rounded-lg ${timeRange === 'Monthly' ? 'shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Monthly
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardData.kpis.map((kpi, i) => (
          <KPICard
            key={i}
            title={kpi.title}
            value={kpi.value}
            icon={kpi.icon}
            trend={{
              value: kpi.change,
              isPositive: kpi.changeType === 'increase',
            }}
          >
            {/* Custom Footer rendering based on index */}
            {i === 0 && (
              <div className="flex items-end gap-1 h-8 opacity-70">
                {[4, 6, 5, 8, 7, 9, 10, 8, 11, 9].map((h, idx) => (
                  <div
                    key={idx}
                    className="w-full bg-primary/60 rounded-t-sm"
                    style={{ height: `${h * 10}%` }}
                  />
                ))}
              </div>
            )}
            {i === 1 && (
              <div className="space-y-2">
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden flex">
                  <div className="h-full bg-primary w-65p" />
                </div>
                <div className="text-xs text-muted-foreground">
                  65% of monthly goal reached
                </div>
              </div>
            )}
            {i === 2 && (
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <Avatar className="w-6 h-6 border-2 border-card">
                    <AvatarFallback className="text-4xs bg-primary/20 text-primary">
                      JD
                    </AvatarFallback>
                  </Avatar>
                  <Avatar className="w-6 h-6 border-2 border-card">
                    <AvatarFallback className="text-4xs bg-primary/20 text-primary">
                      SL
                    </AvatarFallback>
                  </Avatar>
                  <Avatar className="w-6 h-6 border-2 border-card bg-muted text-muted-foreground">
                    <AvatarFallback className="text-4xs">+12</AvatarFallback>
                  </Avatar>
                </div>
                <span className="text-2xs text-muted-foreground leading-tight max-w-25">
                  Recently lost subscribers
                </span>
              </div>
            )}
            {i === 3 && (
              <div className="space-y-2">
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden flex">
                  <div className="h-full bg-primary/40 w-42p" />
                  <div className="h-full bg-primary w-58p" />
                </div>
                <div className="flex justify-between text-2xs text-muted-foreground font-medium">
                  <span>Basic: 42%</span>
                  <span className="text-foreground">Pro: 58%</span>
                </div>
              </div>
            )}
          </KPICard>
        ))}
      </div>

      {/* Middle Row: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <UserGrowthChart data={dashboardData.userGrowth} />
        </div>
        <div className="lg:col-span-4">
          <RevenueChart data={dashboardData.revenueBar} />
        </div>
      </div>

      {/* Bottom Row: Recent Transactions */}
      <div className="grid grid-cols-1">
        <ActivityTable transactions={dashboardData.recentActivity} />
      </div>
    </div>
  );
};

export default DashboardPage;
