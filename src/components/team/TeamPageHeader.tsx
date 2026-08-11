import React, { useState } from 'react';
import { Button, Tooltip } from '@/components/ui';
import { TeamMember } from '@/types/team.types';
import { Download, UserPlus } from 'lucide-react';
import { InviteMemberModal } from './InviteMemberModal';

interface TeamPageHeaderProps {
  setMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
  members?: TeamMember[];
}

export const TeamPageHeader: React.FC<TeamPageHeaderProps> = ({ setMembers, members = [] }) => {
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const hasData = members && members.length > 0;

  return (
    <>
      <div className="hidden sm:flex flex-row items-center justify-between gap-4 mb-2">
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Team Directory</h1>
        </div>
        
        {/* Actions (Desktop only) */}
        <div className="flex items-center gap-3">
          <Tooltip content="No data available to export" disabled={hasData}>
            <Button
              variant="outline"
              disabled={!hasData}
              className="bg-transparent border-border hover:bg-muted text-foreground h-9 px-4 text-xs font-semibold gap-2 disabled:opacity-50 disabled:pointer-events-none"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </Button>
          </Tooltip>
          <Button 
            className="bg-indigo-500 hover:bg-indigo-600 text-white border-none h-9 px-4 text-xs font-semibold gap-2"
            onClick={() => setIsInviteOpen(true)}
          >
            <UserPlus className="w-3.5 h-3.5" />
            Invite Member
          </Button>
        </div>
      </div>

      <InviteMemberModal
        isOpen={isInviteOpen} 
        setMembers={setMembers} 
        onClose={() => setIsInviteOpen(false)} 
      />
    </>
  );
};
