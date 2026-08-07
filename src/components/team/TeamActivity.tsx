import Link from 'next/link';
import { History } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import { getActivityIcon, getIconBg } from '@/lib/utils';
import { ActivityItem } from '@/types/team.types';
import { ROUTES } from '@/constants/routes';

interface TeamActivityProps {
  activity: ActivityItem[];
}

export const TeamActivity: React.FC<TeamActivityProps> = ({ activity }) => {

  return (
    <Card className="flex flex-col bg-card border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base font-semibold text-foreground">Team Activity</h3>
        <History className="w-4 h-4 text-muted-foreground" />
      </div>

      <div className="flex flex-col gap-6 relative">
        {/* Subtle timeline line */}
        <div className="absolute left-4 top-2 bottom-2 w-px bg-border z-0" />

        {activity.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-6">
            No recent activity.
          </p>
        ) : (
          activity.map(item => (
            <div key={item.id} className="relative z-10 flex gap-4">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border shrink-0 ${getIconBg(item.type)}`}>
                {getActivityIcon(item.type)}
              </div>
              <div className="flex flex-col pt-1">
                <span className="text-sm text-muted-foreground leading-snug">
                  <strong className="text-foreground font-semibold">{item.actor}</strong> {item.action} {item.target}
                </span>
                <span className="text-xs text-muted-foreground/60 mt-1">{item.timestamp}</span>
              </div>
            </div>
          ))
        )}
      </div>

      <Link href={ROUTES.dashboard.team.activity} className="block mt-6">
          <Button variant="outline" className="w-full h-10 py-2.5 text-xs font-semibold text-foreground bg-muted/30 hover:bg-muted/50 border border-border rounded-lg transition-colors">
          View All Activity
        </Button>
      </Link>
    </Card>
  );
};
