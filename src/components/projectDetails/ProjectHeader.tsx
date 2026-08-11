import React, { useState } from 'react';
import { Card, Button } from '@/components/ui';
import { ProjectDetails } from '@/types/projectDetails.types';
import { Calendar, Globe, Edit, Trash2 } from 'lucide-react';
import { EditProjectModal } from '@/components/projectsBoard/EditProjectModal';
import { ConfirmDeleteModal } from '@/components/ui/confirm-delete-modal';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ProjectPriority, ProjectStatus } from '@/types/project.types';

interface ProjectHeaderProps {
  project: ProjectDetails;
  onUpdate: (updatedFields: {
    name: string;
    description: string;
    priority: ProjectPriority;
    status: ProjectStatus;
    progress: number;
    team: any[];
    columnId: string;
  }) => void;
}

export const ProjectHeader: React.FC<ProjectHeaderProps> = ({ project, onUpdate }) => {
  const router = useRouter();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const statusMap: Record<string, ProjectStatus> = {
    'PENDING': 'pending',
    'ON GOING': 'in-progress',
    'COMPLETED': 'completed',
  };

  const editProjectData = {
    id: project.id,
    name: project.name,
    description: project.description || '',
    priority: project.priority || 'medium',
    status: statusMap[project.status] || 'pending',
    progress: project.progress || 0,
    team: project.team.map((t) => ({
      id: t.id,
      name: t.name,
      initials: t.initials,
      avatarUrl: t.avatarUrl,
    })),
  };

  const handleDelete = async () => {
    try {
      const res = await fetch(API_ENDPOINTS.projects.detail(project.id), {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete project');
      toast.success(`Project "${project.name}" deleted successfully.`);
      setIsDeleteModalOpen(false);
      router.push('/dashboard/projects');
    } catch {
      toast.error('Could not delete project.');
    }
  };

  const handleUpdate = (updatedFields: any) => {
    onUpdate(updatedFields);
  };

  return (
    <>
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
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="flex items-center gap-3 bg-muted/50 px-5 py-3 rounded-2xl border border-border backdrop-blur-md">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">Team Size</span>
                <span className="text-xl font-bold text-foreground">{project.totalMembers} <span className="text-sm font-medium text-muted-foreground">Members</span></span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                type="button"
                onClick={() => setIsEditModalOpen(true)}
                className="bg-transparent border-border hover:bg-muted text-foreground h-11 px-4 text-xs font-semibold gap-2 rounded-xl shrink-0 cursor-pointer"
              >
                <Edit className="w-4 h-4" /> Edit Project
              </Button>
              <Button
                variant="destructive"
                type="button"
                onClick={() => setIsDeleteModalOpen(true)}
                className="h-11 px-4 text-xs font-semibold gap-2 rounded-xl shrink-0 cursor-pointer text-white"
              >
                <Trash2 className="w-4 h-4" /> Delete Project
              </Button>
            </div>
          </div>

        </div>
      </Card>

      <ConfirmDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="Delete Project"
        message={`Are you sure you want to delete "${project.name}"? This action cannot be undone.`}
      />

      <EditProjectModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        project={editProjectData}
        onUpdate={handleUpdate}
      />
    </>
  );
};
