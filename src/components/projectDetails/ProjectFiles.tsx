import React from 'react';
import { Card, EmptyState } from '@/components/ui';

export const ProjectFiles: React.FC = () => {
  return (
    <Card className="flex flex-col bg-card border-border shadow-sm h-full min-h-75 overflow-hidden">
      <div className="px-6 py-5 border-b border-border bg-muted/20">
        <h3 className="text-sm font-bold text-foreground tracking-wide uppercase">Files</h3>
      </div>
      <div className="flex-1 flex items-center justify-center p-6">
        <EmptyState 
          title="No Files Attached"
          description="Documents and assets will appear here."
          className="bg-transparent border-none shadow-none"
        />
      </div>
    </Card>
  );
};
