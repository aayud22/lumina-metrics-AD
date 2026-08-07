import React from 'react';
import { Card, Badge, EmptyState } from '@/components/ui';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { ListChecks } from 'lucide-react';
import { Milestone } from '@/types/projectDetails.types';

interface ProjectMilestonesProps {
  milestones: Milestone[];
}

export const ProjectMilestones: React.FC<ProjectMilestonesProps> = ({ milestones }) => {
  const getStatusBadge = (status: Milestone['status']) => {
    switch (status) {
      case 'BACKLOG':
        return (
          <Badge variant="outline" className="border-rose-500/50 bg-rose-500/10 text-rose-400 rounded-full px-3 py-1 text-3xs font-bold tracking-widest shadow-[0_0_10px_rgba(244,63,94,0.1)]">
            BACKLOG
          </Badge>
        );
      case 'IN PROGRESS':
        return (
          <Badge variant="outline" className="border-amber-500/50 bg-amber-500/10 text-amber-400 rounded-full px-3 py-1 text-3xs font-bold tracking-widest shadow-[0_0_10px_rgba(245,158,11,0.1)]">
            IN PROGRESS
          </Badge>
        );
      case 'COMPLETED':
        return (
          <Badge variant="outline" className="border-emerald-500/50 bg-emerald-500/10 text-emerald-400 rounded-full px-3 py-1 text-3xs font-bold tracking-widest shadow-[0_0_10px_rgba(16,185,129,0.1)]">
            COMPLETED
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="flex flex-col bg-card border-border shadow-sm mt-6 overflow-hidden">
      <div className="px-6 py-5 border-b border-border bg-muted/20">
        <h3 className="text-sm font-bold text-foreground tracking-wide uppercase">Milestones Timeline</h3>
      </div>
      
      <div className="overflow-x-auto p-4">
        <Table>
          <TableHeader className="border-none">
            <TableRow className="border-none hover:bg-transparent">
              <TableHead className="text-xs font-bold text-muted-foreground uppercase tracking-wider h-12">Name</TableHead>
              <TableHead className="text-xs font-bold text-muted-foreground uppercase tracking-wider h-12">Start Date</TableHead>
              <TableHead className="text-xs font-bold text-muted-foreground uppercase tracking-wider h-12">Due Date</TableHead>
              <TableHead className="text-xs font-bold text-muted-foreground uppercase tracking-wider h-12">End Date</TableHead>
              <TableHead className="text-xs font-bold text-muted-foreground uppercase tracking-wider h-12 text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {milestones.length > 0 ? (
              milestones.map((milestone) => (
                <TableRow key={milestone.id} className="border-b border-border hover:bg-muted/50 transition-colors group">
                  <TableCell className="font-semibold text-sm text-foreground py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                      {milestone.name}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground/80 py-4 font-medium">{milestone.startDate}</TableCell>
                  <TableCell className="text-sm text-muted-foreground/80 py-4 font-medium">{milestone.dueDate}</TableCell>
                  <TableCell className="text-sm text-muted-foreground/80 py-4 font-medium">{milestone.endDate || '-'}</TableCell>
                  <TableCell className="py-4 text-right">
                    {getStatusBadge(milestone.status)}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="p-0">
                  <EmptyState
                    icon={ListChecks}
                    title="No milestones yet"
                    description="Milestones will appear here once they are added to this project."
                  />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
};
