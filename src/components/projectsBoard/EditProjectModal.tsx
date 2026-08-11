import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogHeader,
  DialogFooter,
  DialogContent,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from '@/components/ui/dropdown-menu';
import { PROJECT_PRIORITIES } from '@/constants/project.constants';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/Button';
import { ChevronDown, Loader2, Save } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { ProjectPriority, ProjectStatus, Assignee } from '@/types/project.types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { toast } from 'sonner';

interface EditProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    id: string;
    name: string;
    description?: string;
    priority: ProjectPriority;
    status: ProjectStatus;
    progress: number;
    team: Assignee[];
  };
  onUpdate: (updatedFields: {
    name: string;
    description: string;
    priority: ProjectPriority;
    status: ProjectStatus;
    progress: number;
    team: Assignee[];
    columnId: string;
  }) => void;
}

const STATUS_OPTIONS: { value: ProjectStatus; label: string; activeClasses: string }[] = [
  { value: 'pending', label: 'Planning', activeClasses: 'bg-amber-500/10 text-amber-500 border-amber-500/30' },
  { value: 'in-progress', label: 'Active Development', activeClasses: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/30' },
  { value: 'completed', label: 'Completed', activeClasses: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
];

export const EditProjectModal: React.FC<EditProjectModalProps> = ({
  isOpen,
  onClose,
  project,
  onUpdate,
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<ProjectPriority>('medium');
  const [status, setStatus] = useState<ProjectStatus>('pending');
  const [progress, setProgress] = useState(0);
  const [assignees, setAssignees] = useState<Assignee[]>([]);
  const [isLoadingAssignees, setIsLoadingAssignees] = useState(true);
  const [assignee, setAssignee] = useState<Assignee | null>(null);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setIsLoadingAssignees(true);
    fetch(API_ENDPOINTS.team)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const members: Assignee[] = (data?.members || []).map(
          (m: {
            id: string;
            name: string;
            initials: string;
            avatarUrl?: string | null;
          }) => ({
            id: m.id,
            name: m.name,
            initials: m.initials,
            avatarUrl: m.avatarUrl || undefined,
          })
        );
        setAssignees(members);
        
        // Find existing assignee
        const currentAssignee = project.team[0];
        if (currentAssignee) {
          const match = members.find(m => m.id === currentAssignee.id || m.name === currentAssignee.name);
          setAssignee(match || currentAssignee);
        } else {
          setAssignee(null);
        }
      })
      .catch(() => {
        setAssignees([]);
        setAssignee(project.team[0] || null);
      })
      .finally(() => setIsLoadingAssignees(false));

    setName(project.name);
    setDescription(project.description || '');
    setPriority(project.priority);
    setStatus(project.status);
    setProgress(project.progress);
    setError('');
  }, [isOpen, project]);

  const handleClose = () => {
    setError('');
    onClose();
  };

  const handleSave = async () => {
    if (name.trim().length < 3) {
      setError('Project name must be at least 3 characters long.');
      return;
    }
    setError('');
    setIsSaving(true);

    try {
      const updatedTeam = assignee ? [assignee] : [];
      const columnId = status; // Map status to columns ('pending' | 'in-progress' | 'completed')
      
      const res = await fetch(API_ENDPOINTS.projects.detail(project.id), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
          priority,
          status,
          progress: status === 'completed' ? 100 : progress,
          columnId,
          team: updatedTeam,
        }),
      });

      if (!res.ok) throw new Error('Failed to save project changes');

      onUpdate({
        name: name.trim(),
        description: description.trim(),
        priority,
        status,
        progress: status === 'completed' ? 100 : progress,
        team: updatedTeam,
        columnId,
      });

      toast.success('Project details updated successfully.');
      handleClose();
    } catch {
      toast.error('Could not save project updates.');
    } finally {
      setIsSaving(false);
    }
  };

  // Sync status and progress automatically
  const handleStatusChange = (newStatus: ProjectStatus) => {
    setStatus(newStatus);
    if (newStatus === 'completed') {
      setProgress(100);
    } else if (newStatus === 'pending') {
      setProgress(0);
    } else if (status === 'completed' || status === 'pending') {
      setProgress(50); // Default middle progress when moving to in-progress
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent
        className="sm:max-w-md bg-modal-bg border-modal-border rounded-xl shadow-2xl p-6 sm:p-8"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader className="mb-4">
          <DialogTitle className="text-foreground text-sm font-medium">
            Edit Project Details
          </DialogTitle>
          <DialogDescription className="pt-2 text-13 text-muted-foreground/80 leading-relaxed">
            Update project metrics, status, and team assignments.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-2 overflow-y-auto max-h-[60vh] pr-1">
          <div className="grid gap-2">
            <Label
              htmlFor="name"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wider"
            >
              Project Name <span className="text-destructive ml-0.5">*</span>
            </Label>
            <Input
              id="name"
              placeholder="e.g., Q4 Marketing Campaign"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              className={`bg-modal-input border-modal-border focus-visible:ring-indigo-500/50 ${error ? 'border-destructive' : ''}`}
            />
            {error && <p className="text-3xs text-destructive">{error}</p>}
          </div>

          <div className="grid gap-2">
            <Label
              htmlFor="description"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wider"
            >
              Project Description
            </Label>
            <Textarea
              id="description"
              placeholder="Describe the goals, scope, and key deliverables..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="resize-none h-24 bg-modal-input border-modal-border focus-visible:ring-indigo-500/50"
            />
          </div>

          <div className="grid gap-3">
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Status <span className="text-destructive ml-0.5">*</span>
            </Label>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((opt) => {
                const isActive = status === opt.value;
                return (
                  <Button
                    key={opt.value}
                    type="button"
                    variant="outline"
                    onClick={() => handleStatusChange(opt.value)}
                    className={`rounded-full transition-colors border cursor-pointer h-8.5 px-4 text-xs font-medium ${
                      isActive
                        ? opt.activeClasses
                        : 'bg-transparent text-muted-foreground border-modal-border hover:bg-muted/50 hover:text-foreground'
                    }`}
                  >
                    {opt.label}
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-2">
            <div className="flex justify-between items-center mb-1">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Progress: <span className="text-foreground font-bold">{progress}%</span>
              </Label>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              disabled={status === 'completed' || status === 'pending'}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full accent-indigo-500 h-2 bg-muted rounded-lg appearance-none cursor-pointer disabled:opacity-50"
            />
          </div>

          <div className="grid gap-3">
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Priority Level <span className="text-destructive ml-0.5">*</span>
            </Label>
            <div className="flex flex-wrap gap-2">
              {PROJECT_PRIORITIES.map((p) => {
                const isActive = priority === p.value;
                return (
                  <Button
                    key={p.value}
                    type="button"
                    variant="outline"
                    onClick={() => setPriority(p.value)}
                    className={`rounded-full transition-colors border cursor-pointer h-8.5 px-4 font-medium ${
                      isActive
                        ? p.activeClasses
                        : 'bg-transparent text-muted-foreground border-modal-border hover:bg-muted/50 hover:text-foreground'
                    }`}
                  >
                    {p.label}
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-2">
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Assignee
            </Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="flex items-center justify-between w-full h-12 px-3 bg-modal-input border border-modal-border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer font-normal"
                >
                  {assignee ? (
                    <div className="flex items-center gap-3">
                      <Avatar className="h-6 w-6">
                        <AvatarImage
                          src={assignee.avatarUrl}
                          alt={assignee.name}
                        />
                        <AvatarFallback className="text-3xs">
                          {assignee.initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-foreground">
                        {assignee.name}
                      </span>
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      Unassigned
                    </span>
                  )}
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-75 bg-modal-bg border-modal-border"
              >
                {isLoadingAssignees ? (
                  <div className="flex items-center justify-center p-4">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                  </div>
                ) : assignees.length === 0 ? (
                  <div className="p-4 text-sm text-muted-foreground text-center">
                    No team members available
                  </div>
                ) : (
                  <>
                    <DropdownMenuItem
                      onClick={() => setAssignee(null)}
                      className="flex items-center gap-3 p-2 hover:bg-modal-input focus:bg-modal-input cursor-pointer text-muted-foreground"
                    >
                      <span className="text-sm">Unassign</span>
                    </DropdownMenuItem>
                    {assignees.map((user) => (
                      <DropdownMenuItem
                        key={user.id}
                        onClick={() => setAssignee(user)}
                        className="flex items-center gap-3 p-2 hover:bg-modal-input focus:bg-modal-input cursor-pointer"
                      >
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={user.avatarUrl} alt={user.name} />
                          <AvatarFallback className="text-3xs">
                            {user.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-foreground">
                          {user.name}
                        </span>
                      </DropdownMenuItem>
                    ))}
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <DialogFooter className="sm:justify-end gap-3 pt-6 border-t border-border mt-4">
          <Button
            type="button"
            variant="ghost"
            onClick={handleClose}
            className="text-muted-foreground hover:text-foreground hover:bg-transparent px-4 font-normal"
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white px-6 font-medium gap-2"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                Save Changes
                <Save className="w-4 h-4 opacity-90" />
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
