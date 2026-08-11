import React from 'react';
import { Card, EmptyState } from '@/components/ui';
import { UsageMetrics } from '@/types/billing.types';
import { calculateUsagePercentage, formatNumberWithCommas, formatCompactNumber } from '@/utils/billing.utils';
import { Gauge } from 'lucide-react';

interface UsageMetricsCardProps {
  usage: UsageMetrics | null;
}

export const UsageMetricsCard: React.FC<UsageMetricsCardProps> = ({ usage }) => {
  if (!usage) {
    return (
      <Card className="flex flex-col bg-card border-border p-6 h-full justify-center">
        <EmptyState
          icon={Gauge}
          title="No usage data"
          description="API consumption and team seat usage will appear here once your workspace starts generating activity."
        />
      </Card>
    );
  }

  const apiPercentage = calculateUsagePercentage(usage.apiCalls, usage.apiLimit);
  const seatsPercentage = calculateUsagePercentage(usage.seatsUsed, usage.seatsLimit);
  const remainingSeats = usage.seatsLimit - usage.seatsUsed;

  return (
    <Card className="flex flex-col bg-card border-border p-6 h-full justify-center">
      <div className="flex flex-col py-5">
        {/* API Consumption */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-15 font-bold text-foreground">API Consumption</span>
            <span className="text-sm text-muted-foreground font-medium">{apiPercentage}%</span>
          </div>
          <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-200 rounded-full" 
              style={{ width: `${apiPercentage}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-2xs text-muted-foreground font-medium mt-2">
            <span>{formatNumberWithCommas(usage.apiCalls)} calls</span>
            <span>{formatCompactNumber(usage.apiLimit)} limit</span>
          </div>
        </div>

        {/* Separator */}
        <div className="w-full h-px bg-border/50 my-5" />

        {/* Team Seats */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-15 font-bold text-foreground">Team Seats</span>
            <span className="text-sm text-sky-400 font-medium">{usage.seatsUsed}/{usage.seatsLimit}</span>
          </div>
          <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-sky-400 rounded-full" 
              style={{ width: `${seatsPercentage}%` }}
            />
          </div>
          <div className="text-13 text-muted-foreground mt-3 leading-relaxed pr-4">
            You have <span className="text-foreground font-medium">{remainingSeats} seats</span> remaining in your current tier.
          </div>
        </div>
      </div>
    </Card>
  );
};
