import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogFooter,
  DialogHeader,
  DialogContent,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import { ChevronDown, Loader2 } from 'lucide-react';
import { TeamMember, TeamRole } from '@/types/team.types';
import { Button, Input, Label } from '@/components/ui';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

interface EditMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: TeamMember;
  setMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
}

export const EditMemberModal: React.FC<EditMemberModalProps> = ({
  isOpen,
  onClose,
  member,
  setMembers,
}) => {
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [role, setRole] = useState<TeamRole>('VIEWER');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && member) {
      setName(member.name);
      setTitle(member.title || '');
      setRole(member.role);
      setError('');
    }
  }, [isOpen, member]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Name is required.');
      return;
    }

    if (name.trim().length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_ENDPOINTS.team}?id=${member.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), title: title.trim(), role }),
      });
      if (!res.ok) throw new Error('Failed to update member');

      const computedInitials = name
        .trim()
        .split(' ')
        .map((p) => p[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

      setMembers((prev) =>
        prev.map((m) =>
          m.id === member.id
            ? {
                ...m,
                name: name.trim(),
                title: title.trim(),
                role,
                initials: computedInitials,
              }
            : m
        )
      );

      toast.success(`${name} updated successfully.`);
      onClose();
    } catch {
      toast.error(`Could not update ${name}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setError('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-106.25 bg-bg-alt border-border-alt p-0 overflow-hidden shadow-2xl">
        <form onSubmit={handleSubmit}>
          <div className="p-6 sm:p-8">
            <DialogHeader className="mb-6">
              <DialogTitle className="text-xl font-bold text-foreground tracking-wide">
                Edit Member Details
              </DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="name"
                  className="text-3xs uppercase font-bold tracking-widest text-muted-foreground"
                >
                  Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Liam Vance"
                  required
                  className={`bg-muted/30 border-border focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20 text-sm h-11 px-3 ${error ? 'border-destructive' : ''}`}
                />
                {error && <span className="text-2xs text-destructive">{error}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="title"
                  className="text-3xs uppercase font-bold tracking-widest text-muted-foreground"
                >
                  Job Title
                </Label>
                <Input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Senior Product Designer"
                  className="bg-muted/30 border-border focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20 text-sm h-11 px-3"
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="role"
                  className="text-3xs uppercase font-bold tracking-widest text-muted-foreground"
                >
                  Role
                </Label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full justify-between bg-muted/30 border-border hover:bg-muted/50 hover:text-foreground text-sm font-normal h-11 px-3"
                    >
                      {role.charAt(0).toUpperCase() + role.slice(1).toLowerCase()}
                      <ChevronDown className="w-4 h-4 text-muted-foreground opacity-50" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-[calc(100vw-3rem)] sm:w-93.75 bg-bg-alt border-border">
                    <DropdownMenuItem
                      onClick={() => setRole('VIEWER')}
                      className="cursor-pointer focus:bg-muted"
                    >
                      Viewer
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setRole('EDITOR')}
                      className="cursor-pointer focus:bg-muted"
                    >
                      Editor
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setRole('ADMIN')}
                      className="cursor-pointer focus:bg-muted"
                    >
                      Admin
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
          <DialogFooter className="bg-muted/10 sm:justify-end px-6 py-4 border-t border-border">
            <Button
              type="button"
              variant="ghost"
              onClick={handleClose}
              className="text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 px-4"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-sm px-6 shadow-[0_0_15px_rgba(99,102,241,0.3)]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-1" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
