import React from 'react';
import { Card } from '@/components/ui';
import { ProjectDetails } from '@/types/projectDetails.types';
import { Calendar, Globe } from 'lucide-react';

interface ProjectHeaderProps {
  project: ProjectDetails;
}

export const ProjectHeader: React.FC<ProjectHeaderProps> = ({ project }) => {
  return (
    <Card className="relative overflow-hidden p-8 bg-linear-to-br from-primary/10 via-card to-background border-border shadow-sm backdrop-blur-xl">
      {/* Decorative gradient orb */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-80 pointer-events-none" />
      
      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-bold text-foreground tracking-tight">{project.name}</h2>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-3xs font-bold text-primary uppercase tracking-widest">{project.status}</span>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mt-2">
            <div className="flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-primary/70" />
              <span className="font-medium text-foreground/80">{project.domain}</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-border" />
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-primary/70" />
              <span>Started <span className="text-foreground/80 font-medium">{project.startDate}</span></span>
            </div>
            <div className="w-1 h-1 rounded-full bg-border" />
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-primary/70" />
              <span>Due <span className="text-foreground/80 font-medium">{project.dueDate}</span></span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3 bg-muted/50 px-5 py-3 rounded-2xl border border-border backdrop-blur-md">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">Team Size</span>
            <span className="text-xl font-bold text-foreground">{project.totalMembers} <span className="text-sm font-medium text-muted-foreground">Members</span></span>
          </div>
        </div>

      </div>
    </Card>
  );
};
