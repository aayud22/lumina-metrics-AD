'use client';

import { useState, useEffect } from 'react';
import { Button, ErrorState } from '@/components/ui';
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

  const hasRevenue = dashboardData.revenueTrend.length > 0;
  const hasGrowth = dashboardData.userGrowth.length > 0;
  const hasActivity = dashboardData.recentActivity.length > 0;
  const maxRevenue = hasRevenue
    ? Math.max(...dashboardData.revenueTrend.map((d) => d.value), 1)
    : 1;
  const maxGrowth = hasGrowth
    ? Math.max(...dashboardData.userGrowth.map((d) => d.value), 1)
    : 1;
  const failedCount = dashboardData.recentActivity.filter(
    (t) => t.status === 'Failed'
  ).length;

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
            {i === 0 &&
              (hasRevenue ? (
                <div className="flex items-end gap-1 h-8 opacity-70">
                  {dashboardData.revenueTrend.slice(-10).map((d, idx) => (
                    <div
                      key={idx}
                      className="w-full bg-primary/60 rounded-t-sm"
                      style={{
                        height: `${Math.max(10, Math.round((d.value / maxRevenue) * 100))}%`,
                      }}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">No data available</p>
              ))}
            {i === 1 &&
              (hasGrowth ? (
                <div className="flex items-end gap-1 h-8 opacity-70">
                  {dashboardData.userGrowth.slice(-8).map((d, idx) => (
                    <div
                      key={idx}
                      className="w-full bg-primary/60 rounded-t-sm"
                      style={{
                        height: `${Math.max(10, Math.round((d.value / maxGrowth) * 100))}%`,
                      }}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">No data available</p>
              ))}
            {i === 2 &&
              (hasActivity ? (
                <div className="text-xs text-muted-foreground">
                  <span className="text-foreground font-medium">{failedCount}</span> of{' '}
                  {dashboardData.recentActivity.length} recent transactions refunded or failed
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">No churn data available</p>
              ))}
            {i === 3 &&
              (kpi.planMix && kpi.planMix.length > 0 ? (
                <div className="space-y-2">
                  <div className="flex items-end gap-1 h-8">
                    {kpi.planMix.map((plan, idx) => (
                      <div
                        key={plan.label}
                        className={`flex-1 rounded-t-sm ${idx === 0 ? 'bg-primary/60' : 'bg-primary/40'}`}
                        style={{ height: `${plan.percentage}%` }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between text-2xs text-muted-foreground font-medium">
                    {kpi.planMix.map((plan) => (
                      <span key={plan.label}>
                        {plan.label} {plan.percentage}%
                      </span>
                    ))}
                  </div>
                </div>
              ) : !hasRevenue ? (
                <p className="text-xs text-muted-foreground">No data available</p>
              ) : null)}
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
