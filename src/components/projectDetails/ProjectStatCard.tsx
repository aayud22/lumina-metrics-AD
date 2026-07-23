import React from 'react';
import { Card } from '@/components/ui';

interface ProjectStatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  iconBgClass?: string;
}

export const ProjectStatCard: React.FC<ProjectStatCardProps> = ({ 
  label, 
  value, 
  icon,
  iconBgClass = "bg-primary/20 text-primary" 
}) => {
  return (
    <Card className="group flex items-center gap-5 p-6 bg-card border-border shadow-sm hover:bg-muted/30 hover:border-border/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-md h-full cursor-default">
      <div className={`flex items-center justify-center w-14 h-14 rounded-2xl ${iconBgClass} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-inner`}>
        {icon}
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{label}</span>
        <span className="text-3xl font-extrabold text-foreground tracking-tight">{value}</span>
      </div>
    </Card>
  );
};
