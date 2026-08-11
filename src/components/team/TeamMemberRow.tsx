import React from 'react';
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import { getStatusColor } from '@/lib/utils';
import { TeamMember } from '@/types/team.types';
import { MoreVertical, User, Edit, UserX, Trash2 } from 'lucide-react';
import { ConfirmDeleteModal } from '@/components/ui/confirm-delete-modal';
import { Avatar, AvatarFallback, AvatarImage, Badge, Button } from '@/components/ui';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { EditMemberModal } from './EditMemberModal';

interface TeamMemberRowProps {
  member: TeamMember;
  setMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
}

export const TeamMemberRow: React.FC<TeamMemberRowProps> = ({ member, setMembers }) => {
  const [isRemoveModalOpen, setIsRemoveModalOpen] = React.useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);

  const handleDeactivate = async () => {
    try {
      const res = await fetch(`${API_ENDPOINTS.team}?id=${member.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountStatus: 'deactivated',
          status: 'Offline',
          statusContext: 'Deactivated recently',
        }),
      });
      if (!res.ok) throw new Error('Failed to deactivate member');
      setMembers(prev => prev.map(m => m.id === member.id ? { ...m, accountStatus: 'deactivated', status: 'Offline', statusContext: 'Deactivated recently' } : m));
      toast.success(`${member.name} has been deactivated.`);
    } catch {
      toast.error(`Could not deactivate ${member.name}.`);
    }
  };

  const handleRemove = async () => {
    try {
      const res = await fetch(`${API_ENDPOINTS.team}?id=${member.id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to remove member');
      setMembers(prev => prev.filter(m => m.id !== member.id));
      toast.success(`${member.name} has been removed from the team.`);
      setIsRemoveModalOpen(false);
    } catch {
      toast.error(`Could not remove ${member.name}.`);
      setIsRemoveModalOpen(false);
    }
  };

  return (
    <>
      <div className="flex flex-row items-center justify-between p-4 mb-3 rounded-xl border border-border/50 bg-muted/20 sm:mb-0 sm:py-4 sm:px-4 sm:-mx-4 sm:bg-transparent sm:border-0 sm:border-b sm:border-border sm:rounded-lg hover:bg-muted/50 transition-colors group">
      
      {/* Left: Avatar & Info */}
      <div className="flex items-center gap-4 min-w-0">
        <div className="relative">
          <Avatar className="w-10 h-10 border border-border shrink-0">
            <AvatarImage src={member.avatarUrl} alt={member.name} />
            <AvatarFallback className="bg-primary/20 text-primary text-xs">{member.initials}</AvatarFallback>
          </Avatar>
          {/* Status Dot (Mobile only) */}
          <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-background sm:hidden ${getStatusColor(member.status)}`} />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-semibold text-foreground truncate">{member.name}</span>
          <span className="text-xs text-muted-foreground truncate">{member.title}</span>
        </div>
      </div>

      {/* Right: Role, Status, Actions */}
      <div className="flex flex-col sm:flex-row items-end sm:items-center justify-between sm:justify-end gap-2 min-w-0 shrink-0">
        
        {/* Role Badge */}
        <div className="shrink-0 sm:w-24 flex items-center justify-end">
          <Badge variant="outline" className="bg-muted/50 border-border text-muted-foreground uppercase text-4xs font-bold tracking-widest px-2 py-0.5 rounded-full">
            {member.role}
          </Badge>
        </div>

        {/* Status (Desktop only) */}
        <div className="hidden sm:flex sm:flex-none sm:w-32 flex-col items-end sm:text-right min-w-0">
          <div className="flex items-center gap-1.5 min-w-0 max-w-full">
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${getStatusColor(member.status)}`} />
            <span className="text-xs font-semibold text-foreground truncate">{member.status}</span>
          </div>
          <span className="text-3xs text-muted-foreground mt-0.5 truncate w-full text-right">{member.statusContext}</span>
        </div>

        {/* Action Menu */}
        <div className="shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6 sm:h-8 sm:w-8 -mr-1 sm:mr-0 text-muted-foreground hover:text-foreground">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 bg-card border-border">
              <DropdownMenuItem className="cursor-pointer focus:bg-muted text-xs gap-2">
                <User className="w-3.5 h-3.5 text-muted-foreground" /> View Profile
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => setIsEditModalOpen(true)}
                className="cursor-pointer focus:bg-muted text-xs gap-2"
              >
                <Edit className="w-3.5 h-3.5 text-muted-foreground" /> Edit Member
              </DropdownMenuItem>
              
              {member.accountStatus !== 'deactivated' && (
                <>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem 
                    onClick={handleDeactivate}
                    className="cursor-pointer focus:bg-muted text-xs gap-2 text-amber-500 focus:text-amber-400"
                  >
                    <UserX className="w-3.5 h-3.5" /> Deactivate
                  </DropdownMenuItem>
                </>
              )}
              
              <DropdownMenuSeparator className="bg-border" />
              <DropdownMenuItem 
                onClick={() => setIsRemoveModalOpen(true)}
                className="cursor-pointer focus:bg-muted text-xs gap-2 text-rose-500 focus:text-rose-400"
              >
                <Trash2 className="w-3.5 h-3.5" /> Remove Member
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      </div>
      
      <ConfirmDeleteModal
        isOpen={isRemoveModalOpen}
        onClose={() => setIsRemoveModalOpen(false)}
        onConfirm={handleRemove}
        title="Remove Member"
        message={`Are you sure you want to remove ${member.name} from the team? This action cannot be undone.`}
      />

      <EditMemberModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        member={member}
        setMembers={setMembers}
      />
    </>
  );
};
