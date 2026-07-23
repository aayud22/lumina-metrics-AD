import React from 'react';
import { Card } from '@/components/ui';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { TeamMember } from '@/types/projectDetails.types';

interface ProjectTeamListProps {
  team: TeamMember[];
}

export const ProjectTeamList: React.FC<ProjectTeamListProps> = ({ team }) => {
  return (
    <Card className="flex flex-col bg-card border-border shadow-sm h-full overflow-hidden">
      <div className="px-6 py-5 border-b border-border bg-muted/20">
        <h3 className="text-sm font-bold text-foreground tracking-wide uppercase">Team Members</h3>
      </div>
      <div className="flex flex-col overflow-y-auto max-h-75 p-3 space-y-1 custom-scrollbar">
        {team.map((member) => (
          <div key={member.id} className="group flex items-center gap-4 px-4 py-3 hover:bg-muted/50 rounded-xl transition-all duration-300 cursor-default">
            <Avatar className="w-10 h-10 border-2 border-border group-hover:border-primary/50 transition-colors">
              <AvatarImage src={member.avatarUrl} alt={member.name} />
              <AvatarFallback className="text-xs bg-primary/20 text-primary font-bold">{member.initials}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">{member.name}</span>
              <span className="text-xs text-muted-foreground/80 mt-0.5">{member.email}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
