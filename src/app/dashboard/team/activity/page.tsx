import { Card } from '@/components/ui';
import { getActivityIcon, getIconBg } from '@/lib/utils';
import { MOCK_TEAM_ACTIVITY } from '@/constants/team.constants';

const TeamActivityPage = () => {
  // We can duplicate the mock array a few times to make it look like a longer log
  const extendedActivity = [...MOCK_TEAM_ACTIVITY, ...MOCK_TEAM_ACTIVITY.map(a => ({...a, id: a.id + '_2'})), ...MOCK_TEAM_ACTIVITY.map(a => ({...a, id: a.id + '_3'}))];

  return (
    <div className="flex flex-col max-w-4xl w-full pb-10">
      
      <Card className="flex flex-col bg-card border-border p-8">
        <div className="flex flex-col gap-8 relative">
          {/* Subtle timeline line */}
          <div className="absolute left-6 top-2 bottom-2 w-px bg-border z-0" />
          
          {extendedActivity.map(activity => (
            <div key={activity.id} className="relative z-10 flex gap-6">
              <div className={`flex items-center justify-center w-12 h-12 rounded-full border shrink-0 ${getIconBg(activity.type)}`}>
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex flex-col pt-1.5">
                <span className="text-base text-muted-foreground leading-snug">
                  <strong className="text-foreground font-semibold">{activity.actor}</strong> {activity.action} <span className="text-foreground/80">{activity.target}</span>
                </span>
                <span className="text-sm text-muted-foreground/60 mt-1">{activity.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default TeamActivityPage;
