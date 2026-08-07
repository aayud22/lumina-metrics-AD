import React from 'react';
import { HelpCard } from './HelpCard';
import { TeamActivity } from './TeamActivity';
import { RoleDistribution } from './RoleDistribution';
import { TeamMember, ActivityItem } from '@/types/team.types';

interface TeamSidebarProps {
  members: TeamMember[];
  activity: ActivityItem[];
}

export const TeamSidebar: React.FC<TeamSidebarProps> = ({ members, activity }) => {
  return (
    <div className="flex flex-col gap-6">
      <TeamActivity activity={activity} />
      <RoleDistribution members={members} />
      <HelpCard />
    </div>
  );
};
