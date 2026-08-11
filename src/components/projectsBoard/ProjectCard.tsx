import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarIcon, MoreVertical, Edit, Trash2 } from 'lucide-react';
import { Draggable } from '@hello-pangea/dnd';
import { ProjectItem } from '@/types/project.types';
import { getStatusBadgeVariant } from './projectHelpers';
import { Avatar, AvatarFallback, Badge, Progress, Button } from '@/components/ui';
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ConfirmDeleteModal } from '@/components/ui/confirm-delete-modal';
import { EditProjectModal } from './EditProjectModal';
import { ROUTES } from '@/constants/routes';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { toast } from 'sonner';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onEditProject?: (id: string, updated: Partial<ProjectItem>) => void;
  onDeleteProject?: (id: string) => void;
}

export const ProjectCard = ({
  project,
  index,
  onEditProject,
  onDeleteProject,
}: ProjectCardProps) => {
  const router = useRouter();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleDelete = async () => {
    try {
      const res = await fetch(API_ENDPOINTS.projects.detail(project.id), {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete project');

      if (onDeleteProject) {
        onDeleteProject(project.id);
      }
      toast.success(`Project "${project.name}" deleted successfully.`);
      setIsDeleteModalOpen(false);
    } catch {
      toast.error('Could not delete project.');
    }
  };

  const handleUpdate = (updatedFields: any) => {
    if (onEditProject) {
      onEditProject(project.id, updatedFields);
    }
  };

  return (
    <Draggable draggableId={project.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => router.push(ROUTES.dashboard.projects.detail(project.id))}
          className={`group bg-card rounded-xl p-5 shadow-sm border ${
            snapshot.isDragging
              ? 'border-primary/50 shadow-lg shadow-primary/10 rotate-2'
              : 'border-border/60 hover:border-border hover:shadow-md'
          } transition-all duration-200 cursor-pointer active:cursor-grabbing mb-4 flex flex-col gap-4`}
        >
          {/* Header */}
          <div className="flex justify-between items-start gap-2">
            <h4 className="text-base font-semibold text-foreground leading-snug truncate flex-1">
              {project.name}
            </h4>
            <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
              <Badge
                variant={getStatusBadgeVariant(project.status)}
                className="capitalize text-3xs px-2 py-0.5"
              >
                {project.status.replace('-', ' ')}
              </Badge>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-foreground">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-card border-border">
                  <DropdownMenuItem onClick={() => setIsEditModalOpen(true)} className="cursor-pointer gap-2">
                    <Edit className="w-3.5 h-3.5 text-muted-foreground" /> Edit Details
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setIsDeleteModalOpen(true)} className="text-rose-500 hover:text-rose-400 cursor-pointer gap-2">
                    <Trash2 className="w-3.5 h-3.5" /> Delete Project
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Description */}
          {project.description && (
            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {project.description}
            </p>
          )}

          {/* Progress */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-muted-foreground font-medium">
                Progress
              </span>
              <span className="text-xs font-semibold text-foreground">
                {project.progress}%
              </span>
            </div>
            <Progress value={project.progress} className="h-2" />
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-border/40 mt-auto">
            {/* Team Avatars */}
            <div className="flex -space-x-2">
              {project.team.map((assignee, i) => (
                <Avatar
                  key={assignee.id}
                  className="w-7 h-7 border-2 border-card"
                  style={{ zIndex: 10 - i }}
                >
                  <AvatarFallback className="text-3xs bg-gradient-to-tr from-primary to-indigo-600 text-white font-medium">
                    {assignee.initials}
                  </AvatarFallback>
                </Avatar>
              ))}
              {project.team.length === 0 && (
                <div className="w-7 h-7 rounded-full border-2 border-dashed border-border flex items-center justify-center">
                  <span className="sr-only">Unassigned</span>
                </div>
              )}
            </div>

            {/* Due Date */}
            {project.dueDate && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                <CalendarIcon className="w-3.5 h-3.5" />
                <span>{project.dueDate}</span>
              </div>
            )}
          </div>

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
            project={{
              ...project,
              priority: project.priority || 'medium',
            }}
            onUpdate={handleUpdate}
          />
        </div>
      )}
    </Draggable>
  );
};
