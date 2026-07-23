import React from 'react';
import { HelpCard } from './HelpCard';
import { TeamActivity } from './TeamActivity';
import { RoleDistribution } from './RoleDistribution';

export const TeamSidebar: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      <TeamActivity />
      <RoleDistribution />
      <HelpCard />
    </div>
  );
};
