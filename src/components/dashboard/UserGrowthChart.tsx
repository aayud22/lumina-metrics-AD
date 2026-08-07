'use client';

import { ChartDataPoint } from '@/types';
import { CustomTooltip } from './CustomTooltip';
import { ChartContainer } from './ChartContainer';
import { ChartEmptyState } from './ChartEmptyState';
import { Area, XAxis, Tooltip, AreaChart, ResponsiveContainer } from 'recharts';

export const UserGrowthChart = ({ data }: { data: ChartDataPoint[] }) => {
  const legendAction = (
    <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
      <div className="flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-primary" />
        New Users
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-primary/40" />
        Returning
      </div>
    </div>
  );

  return (
    <ChartContainer
      title="Growth Overview"
      subtitle="Subscription growth performance across Q1-Q3"
      action={legendAction}
    >
      {data.length === 0 ? (
        <ChartEmptyState />
      ) : (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="date"
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
            dy={10}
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
            dataKey="new"
            stroke="var(--primary)"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorNew)"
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
