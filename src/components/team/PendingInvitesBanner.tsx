import React from 'react';
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui';

interface PendingInvitesBannerProps {
  count: number;
  onManage: () => void;
}

export const PendingInvitesBanner: React.FC<PendingInvitesBannerProps> = ({ count, onManage }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-muted/30 border border-border rounded-xl p-4 mt-6 gap-4 sm:gap-0">
      <div className="flex items-start sm:items-center gap-4">
        <div className="flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-muted border border-border">
          <Mail className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-foreground">Pending Team Invites</span>
          <span className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
            You have {count} {count === 1 ? 'invitation' : 'invitations'} that haven&apos;t been accepted yet.
          </span>
        </div>
      </div>
      <Button 
        onClick={onManage}
        variant="secondary"
        className="w-full sm:w-auto shrink-0 text-xs font-semibold bg-primary hover:bg-primary/90 text-primary-foreground px-3 h-8 py-1.5 rounded-lg transition-colors whitespace-nowrap"
      >
        Manage Invites
      </Button>
    </div>
  );
};
