'use client';

import { AnalyticsData } from '@/types';
import { CustomTooltip } from '../dashboard/CustomTooltip';
import { ChartContainer } from '../dashboard/ChartContainer';
import { ChartEmptyState } from '../dashboard/ChartEmptyState';
import {
  Area,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  ResponsiveContainer,
} from 'recharts';

export const EngagementChart = ({
  data,
}: {
  data: AnalyticsData['engagementOverview'];
}) => {
  const legendAction = (
    <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
      <div className="flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-primary" />
        Desktop
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-primary/40" />
        Mobile
      </div>
    </div>
  );

  return (
    <ChartContainer
      title="Engagement Overview"
      subtitle="Active users and interaction volume across platforms"
      action={legendAction}
    >
      {data.length === 0 ? (
        <ChartEmptyState />
      ) : (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorDesktop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{
              fill: 'var(--muted-foreground)',
              fontSize: 11,
              fontWeight: 500,
            }}
            dy={10}
            minTickGap={20}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{
              fill: 'var(--muted-foreground)',
              fontSize: 11,
              fontWeight: 500,
            }}
            tickFormatter={(value) =>
              `${value >= 1000 ? value / 1000 + 'k' : value}`
            }
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              stroke: 'var(--muted)',
              strokeWidth: 1,
              strokeDasharray: '4 4',
            }}
          />
          <Area
            type="monotone"
            dataKey="desktop"
            name="Desktop"
            stroke="var(--primary)"
            strokeWidth={4}
            fillOpacity={1}
            fill="url(#colorDesktop)"
            activeDot={{
              r: 6,
              fill: 'var(--background)',
              stroke: 'var(--primary)',
              strokeWidth: 3,
            }}
          />
          <Area
            type="monotone"
            dataKey="mobile"
            name="Mobile"
            stroke="var(--primary)"
            strokeWidth={4}
            strokeDasharray="8 8"
            fillOpacity={0}
            fill="none"
            activeDot={{
              r: 6,
              fill: 'var(--background)',
              stroke: 'var(--primary)',
              strokeWidth: 3,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
      )}
    </ChartContainer>
  );
};
