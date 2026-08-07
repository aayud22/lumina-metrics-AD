'use client';

import {
  Pie,
  Cell,
  Legend,
  Tooltip,
  PieChart,
  ResponsiveContainer,
} from 'recharts';
import { CustomTooltip } from './CustomTooltip';
import { ChartContainer } from './ChartContainer';
import { ChartEmptyState } from './ChartEmptyState';

interface DeviceDistributionData {
  name: string;
  value: number;
  fill: string;
}

export const DeviceDistributionChart = ({
  data,
}: {
  data: DeviceDistributionData[];
}) => {
  return (
    <ChartContainer title="Devices">
      {data.length === 0 || data.every((d) => !d.value) ? (
        <ChartEmptyState />
      ) : (
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip variant="pie" />} />
          <Legend
            wrapperStyle={{
              fontSize: '12px',
              color: 'var(--muted-foreground)',
            }}
            iconType="circle"
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
          />
        </PieChart>
      </ResponsiveContainer>
      )}
    </ChartContainer>
  );
};
