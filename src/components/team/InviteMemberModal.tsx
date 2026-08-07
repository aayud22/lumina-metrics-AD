import React, { useState } from 'react';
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
import { REGEX } from '@/constants/regex';
import { ChevronDown, Loader2 } from 'lucide-react';
import { TeamMember, TeamRole } from '@/types/team.types';
import { Button, Input, Label, Textarea } from '@/components/ui';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

interface InviteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  setMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
}

export const InviteMemberModal: React.FC<InviteMemberModalProps> = ({ isOpen, onClose, setMembers }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [role, setRole] = useState<TeamRole>('VIEWER');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) return;

    if (!REGEX.EMAIL.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(API_ENDPOINTS.team, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role, message }),
      });
      if (!res.ok) throw new Error('Failed to send invite');

      const data = await res.json();
      if (data.member) {
        setMembers((prev) => [...prev, data.member as TeamMember]);
      }
      toast.success(`Invitation sent to ${email}`);

      setEmail('');
      setRole('VIEWER');
      setMessage('');
      setError('');
      onClose();
    } catch {
      toast.error(`Could not send invitation to ${email}.`);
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
              <DialogTitle className="text-xl font-bold text-foreground tracking-wide">Invite Member</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="text-3xs uppercase font-bold tracking-widest text-muted-foreground">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="colleague@acme.com"
                  required
                  className={`bg-muted/30 border-border focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20 text-sm h-11 px-3 ${error ? 'border-destructive' : ''}`}
                />
                {error && <span className="text-2xs text-destructive">{error}</span>}
              </div>
              
              <div className="flex flex-col gap-2">
                <Label htmlFor="role" className="text-3xs uppercase font-bold tracking-widest text-muted-foreground">
                  Role
                </Label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="w-full justify-between bg-muted/30 border-border hover:bg-muted/50 hover:text-foreground text-sm font-normal h-11 px-3"
                    >
                      {role.charAt(0).toUpperCase() + role.slice(1).toLowerCase()}
                      <ChevronDown className="w-4 h-4 text-muted-foreground opacity-50" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-[calc(100vw-3rem)] sm:w-93.75 bg-bg-alt border-border">
                    <DropdownMenuItem onClick={() => setRole('VIEWER')} className="cursor-pointer focus:bg-muted">Viewer</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setRole('EDITOR')} className="cursor-pointer focus:bg-muted">Editor</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setRole('ADMIN')} className="cursor-pointer focus:bg-muted">Admin</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="message" className="text-3xs uppercase font-bold tracking-widest text-muted-foreground">
                  Message (Optional)
                </Label>
                <Textarea
                  id="message"
                  value={message}
                  placeholder="Join our team on Acme Corp..."
                  onChange={(e) => setMessage(e.target.value)}
                  className="bg-muted/30 border-border focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20 text-sm min-h-25 resize-none px-3 py-3"
                />
              </div>
            </div>
          </div>
          <DialogFooter className="bg-muted/10 sm:justify-end px-6 py-4 border-t border-border">
            <Button type="button" variant="ghost" onClick={handleClose} className="text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 px-4">
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-sm px-6 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-1" />
                  Sending...
                </>
              ) : (
                'Send Invite'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
