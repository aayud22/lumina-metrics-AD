'use client';

import { ChartDataPoint } from '@/types';
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Tooltip } from '@/components/ui';
import { MoreVertical, ExternalLink, Download, Share2, FileLineChart } from 'lucide-react';
import { formatCurrency } from '@/utils/billing.utils';
import { CustomTooltip } from './CustomTooltip';
import { ChartContainer } from './ChartContainer';
import { ChartEmptyState } from './ChartEmptyState';
import { Bar, BarChart, ResponsiveContainer, Tooltip as RechartsTooltip, XAxis } from 'recharts';

export const RevenueChart = ({ data }: { data: ChartDataPoint[] }) => {
  const totalRevenue = data.reduce((sum, d) => sum + d.value, 0);
  const monthlyAverage = data.length > 0 ? totalRevenue / data.length : 0;
  const hasData = data && data.length > 0;

  const actionMenu = (
    <Tooltip content="No data available to export" disabled={hasData}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            disabled={!hasData}
            className="h-8 w-8 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50 disabled:pointer-events-none"
          >
            <MoreVertical className="w-5 h-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem className="cursor-pointer gap-2 focus:bg-muted">
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
            View Details
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer gap-2 focus:bg-muted">
            <FileLineChart className="w-4 h-4 text-muted-foreground" />
            Export Data
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer gap-2 focus:bg-muted">
            <Download className="w-4 h-4 text-muted-foreground" />
            Download Chart
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer gap-2 focus:bg-muted">
            <Share2 className="w-4 h-4 text-muted-foreground" />
            Share
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Tooltip>
  );

  return (
    <div className="h-full flex flex-col gap-4">
      <ChartContainer title="Revenue Bar" action={actionMenu}>
        {data.length === 0 ? (
          <ChartEmptyState />
        ) : (
        <div className="flex flex-col h-full">
          <div className="flex-1 min-h-50">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
              >
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
                  dy={10}
                />
                <RechartsTooltip
                  content={<CustomTooltip variant="revenue" />}
                  cursor={{ fill: 'var(--muted)', opacity: 0.1 }}
                />
                <Bar
                  dataKey="value"
                  fill="var(--primary)"
                  radius={[4, 4, 0, 0]}
                  barSize={20}
                  opacity={0.15}
                  activeBar={{ opacity: 0.8 }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t border-border pt-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Total revenue</span>
              <span className="font-semibold text-foreground tracking-tight">
                {formatCurrency(totalRevenue)}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Monthly average</span>
              <span className="font-semibold text-muted-foreground tracking-tight">
                {formatCurrency(monthlyAverage)}
              </span>
            </div>
          </div>
        </div>
        )}
      </ChartContainer>
    </div>
  );
};
