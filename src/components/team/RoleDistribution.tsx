import React from 'react';
import { Award } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import { TeamMember } from '@/types/team.types';

interface RoleDistributionProps {
  members: TeamMember[];
}

const SEAT_LIMITS = {
  admins: 5,
  editors: 20,
  viewers: Infinity,
};

export const RoleDistribution: React.FC<RoleDistributionProps> = ({ members }) => {
  const adminsUsed = members.filter((m) => m.role === 'ADMIN').length;
  const editorsUsed = members.filter((m) => m.role === 'EDITOR').length;
  const viewersUsed = members.filter((m) => m.role === 'VIEWER').length;

  const admins = { used: adminsUsed, total: SEAT_LIMITS.admins };
  const editors = { used: editorsUsed, total: SEAT_LIMITS.editors };
  const viewers = { used: viewersUsed, isUnlimited: true };

  return (
    <Card className="flex flex-col bg-card border-border p-6">
      <h3 className="text-base font-semibold text-foreground mb-6">Role Distribution</h3>

      <div className="flex flex-col gap-5">

        {/* Admins */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-foreground">Admins</span>
            <span className="text-muted-foreground">{admins.used}/{admins.total} seats</span>
          </div>
          <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-400 rounded-full"
              style={{ width: `${(admins.used / (admins.total || 1)) * 100}%` }}
            />
          </div>
        </div>

        {/* Editors */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-foreground">Editors</span>
            <span className="text-muted-foreground">{editors.used}/{editors.total} seats</span>
          </div>
          <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-400 rounded-full"
              style={{ width: `${(editors.used / (editors.total || 1)) * 100}%` }}
            />
          </div>
        </div>

        {/* Viewers */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-foreground">Viewers</span>
            <span className="text-muted-foreground">{viewers.isUnlimited ? 'Unlimited' : `${viewers.used} seats`}</span>
          </div>
          <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-muted-foreground rounded-full w-full" />
          </div>
        </div>

      </div>

      {/* Upgrade Alert Box */}
      <div className="mt-8 bg-indigo-500/5 border border-indigo-500/10 rounded-xl p-4 flex flex-col">
        <div className="flex items-center gap-2 mb-2">
          <Award className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-bold text-indigo-300">Plan Upgrade Required</span>
        </div>
        <p className="text-2xs text-muted-foreground leading-relaxed mb-4">
          You are approaching your admin seat limit. Upgrade to Enterprise Plus for unlimited admin roles.
        </p>
        <Button variant="outline" className="w-full h-10 py-2 text-xs font-semibold text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 hover:text-indigo-200 border border-indigo-500/20 rounded-lg transition-colors">
          Manage Roles
        </Button>
      </div>

    </Card>
  );
};
