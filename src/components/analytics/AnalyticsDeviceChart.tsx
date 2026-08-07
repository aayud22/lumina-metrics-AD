'use client';

import { Pie, Cell, Tooltip, PieChart, ResponsiveContainer } from 'recharts';
import { AnalyticsData } from '@/types';
import { CustomTooltip } from '../dashboard/CustomTooltip';
import { ChartContainer } from '../dashboard/ChartContainer';
import { ChartEmptyState } from '../dashboard/ChartEmptyState';

export const AnalyticsDeviceChart = ({
  data,
}: {
  data: AnalyticsData['deviceDistribution'];
}) => {
  return (
    <ChartContainer title="Device Distribution">
      {data.length === 0 || data.every((d) => !d.value) ? (
        <ChartEmptyState />
      ) : (
      <div className="flex flex-col w-full h-full">
        <div className="relative w-full flex-1 min-h-55">
          {/* Custom centered label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-3xl font-bold text-foreground">
              {Math.round(data.find((d) => d.name === 'Desktop')?.value || 0)}%
            </span>
            <span className="text-3xs font-semibold text-muted-foreground uppercase tracking-widest mt-1">
              Desktop
            </span>
          </div>

          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                cx="50%"
                cy="50%"
                data={data}
                stroke="none"
                dataKey="value"
                innerRadius={70}
                outerRadius={90}
                paddingAngle={5}
                cornerRadius={5}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip variant="pie" />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="px-4 py-4 mt-auto">
          <ul className="flex flex-col gap-2 w-full max-w-50 mx-auto">
            {data.map((entry, index) => (
              <li
                key={`item-${index}`}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: entry.fill }}
                  />
                  <span className="text-muted-foreground font-medium">
                    {entry.name}
                  </span>
                </div>
                <span className="font-semibold text-foreground">
                  {entry.value}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      )}
    </ChartContainer>
  );
};
