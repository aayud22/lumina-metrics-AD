import React from 'react';
import { Card, Button, Badge } from '@/components/ui';
import { SubscriptionPlan } from '@/types/billing.types';
import { formatFullDate, formatNumberWithCommas } from '@/utils/billing.utils';
import { ArrowUpRight } from 'lucide-react';

interface CurrentPlanCardProps {
  plan: SubscriptionPlan;
}

export const CurrentPlanCard: React.FC<CurrentPlanCardProps> = ({ plan }) => {
  return (
    <Card className="flex flex-col bg-card border-border p-8 h-full relative overflow-hidden">
      {/* Top right shadow glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <Badge variant="outline" className="bg-muted/30 text-muted-foreground border-border text-3xs tracking-widest font-semibold px-3 py-1 rounded-full uppercase mb-6 w-fit">
          Current Plan
        </Badge>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
          <h2 className="text-28 font-bold text-foreground tracking-tight">{plan.name}</h2>
          <div className="flex items-baseline">
            <span className="text-40 font-bold text-foreground leading-none">${plan.price}</span>
            <span className="text-xl text-muted-foreground font-medium ml-1">/{plan.interval}</span>
          </div>
        </div>
        
        <p className="text-15 text-muted-foreground mb-8">
          Next billing cycle starts on {formatFullDate(plan.nextBillingDate)}
        </p>

        {/* Separator */}
        <div className="w-full h-px bg-border/50 mb-8" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div className="flex flex-col gap-2">
            <span className="text-2xs font-semibold text-muted-foreground uppercase tracking-wider">Seats Included</span>
            <span className="text-base font-bold text-foreground">{plan.seatsIncluded} Total</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-2xs font-semibold text-muted-foreground uppercase tracking-wider">API Credits</span>
            <span className="text-base font-bold text-foreground">{formatNumberWithCommas(plan.apiCredits)}</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-2xs font-semibold text-muted-foreground uppercase tracking-wider">Storage</span>
            <span className="text-base font-bold text-foreground">{plan.storageGB} GB</span>
          </div>
        </div>
        
        {/* Separator above buttons */}
        <div className="w-full h-px bg-border/50 mb-8" />
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10">
        <Button className="w-full sm:w-auto bg-indigo-200 hover:bg-indigo-300 text-indigo-950 font-bold px-6 py-2.5 h-auto shadow-sm gap-1.5">
          Upgrade Plan <ArrowUpRight className="w-4 h-4 ml-0.5" strokeWidth={2.5} />
        </Button>
        <Button variant="outline" className="w-full sm:w-auto bg-transparent border-border text-foreground hover:bg-muted font-medium px-6 py-2.5 h-auto">
          Change Billing Cycle
        </Button>
      </div>
    </Card>
  );
};
