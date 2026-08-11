import React from 'react';
import { Card, Button, Badge, EmptyState, Tooltip } from '@/components/ui';
import { SubscriptionPlan, SubscriptionTier } from '@/types/billing.types';
import { formatFullDate, formatNumberWithCommas } from '@/utils/billing.utils';
import { ArrowUpRight, Package } from 'lucide-react';

interface CurrentPlanCardProps {
  plan: SubscriptionPlan | null;
}

const TIER_BADGE: Record<SubscriptionTier, { label: string; className: string }> = {
  [SubscriptionTier.FREE]: {
    label: 'Free',
    className: 'bg-muted/50 text-muted-foreground border-border',
  },
  [SubscriptionTier.PRO]: {
    label: 'Pro',
    className: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  },
  [SubscriptionTier.ENTERPRISE]: {
    label: 'Enterprise',
    className: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  },
};

export const CurrentPlanCard: React.FC<CurrentPlanCardProps> = ({ plan }) => {
  const tierBadge = plan ? TIER_BADGE[plan.tier] : null;

  if (!plan) {
    return (
      <Card className="flex flex-col bg-card border-border p-8 h-full relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex-1 flex flex-col justify-center py-6">
          <EmptyState
            icon={Package}
            title="No active plan"
            description="You haven't subscribed to a plan yet. Your plan details will appear here once you pick one."
          />
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10 mt-auto border-t border-border/50 pt-6">
          <Tooltip content="No active plan to upgrade" disabled={false}>
            <Button disabled className="w-full sm:w-auto bg-indigo-200 hover:bg-indigo-300 text-indigo-950 font-bold px-6 py-2.5 h-auto shadow-sm gap-1.5 disabled:opacity-50 disabled:pointer-events-none">
              Upgrade Plan <ArrowUpRight className="w-4 h-4 ml-0.5" strokeWidth={2.5} />
            </Button>
          </Tooltip>
          <Tooltip content="No active plan to change billing cycle" disabled={false}>
            <Button disabled variant="outline" className="w-full sm:w-auto bg-transparent border-border text-foreground hover:bg-muted font-medium px-6 py-2.5 h-auto disabled:opacity-50 disabled:pointer-events-none">
              Change Billing Cycle
            </Button>
          </Tooltip>
        </div>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col bg-card border-border p-8 h-full relative overflow-hidden">
      {/* Top right shadow glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <Badge
          variant="outline"
          className={`${tierBadge?.className ?? 'bg-muted/30 text-muted-foreground border-border'} text-3xs tracking-widest font-semibold px-3 py-1 rounded-full uppercase mb-6 w-fit`}
        >
          {tierBadge?.label ?? 'Current Plan'}
        </Badge>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
          <h2 className="text-28 font-bold text-foreground tracking-tight">{plan.name}</h2>
          <div className="flex items-baseline">
            <span className="text-40 font-bold text-foreground leading-none">${plan.price}</span>
            <span className="text-xl text-muted-foreground font-medium ml-1">/{plan.interval}</span>
          </div>
        </div>
        
        <p className="text-15 text-muted-foreground mb-8">
          {plan.nextBillingDate
            ? `Next billing cycle starts on ${formatFullDate(plan.nextBillingDate)}`
            : 'No upcoming billing cycle scheduled'}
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
        <Tooltip content="Cannot change billing cycle on a free plan" disabled={plan.tier !== SubscriptionTier.FREE}>
          <Button
            variant="outline"
            disabled={plan.tier === SubscriptionTier.FREE}
            className="w-full sm:w-auto bg-transparent border-border text-foreground hover:bg-muted font-medium px-6 py-2.5 h-auto disabled:opacity-50 disabled:pointer-events-none"
          >
            Change Billing Cycle
          </Button>
        </Tooltip>
      </div>
    </Card>
  );
};
