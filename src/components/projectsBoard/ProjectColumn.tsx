import { useState, useRef, useEffect } from 'react';
import {
  Input,
  Button,
  DropdownMenu,
  DropdownMenuItem,
  ConfirmDeleteModal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuSeparator,
} from '@/components/ui';
import { ProjectCard } from './ProjectCard';
import { Droppable } from '@hello-pangea/dnd';
import { MoreHorizontal } from 'lucide-react';
import { getColumnIcon } from './projectHelpers';
import { ProjectColumnData, ProjectItem } from '@/types/project.types';

interface ProjectColumnProps {
  column: ProjectColumnData;
  projects: ProjectItem[];
  onEditSection?: (id: string, newTitle: string) => void;
  onDeleteSection?: (id: string) => void;
  onEditProject?: (id: string, updated: Partial<ProjectItem>) => void;
  onDeleteProject?: (id: string) => void;
}

export const ProjectColumn = ({
  column,
  projects,
  onEditSection,
  onDeleteSection,
  onEditProject,
  onDeleteProject,
}: ProjectColumnProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSaveEdit = () => {
    if (editTitle.trim() && onEditSection) {
      onEditSection(column.id, editTitle.trim());
    } else {
      setEditTitle(column.title); // Reset if empty
    }
    setIsEditing(false);
  };

  const handleConfirmDelete = () => {
    if (onDeleteSection) {
      onDeleteSection(column.id);
    }
    setIsDeleteModalOpen(false);
  };

  return (
    <>
      <div className="flex flex-col w-85 shrink-0 h-full max-h-full">
        {/* Column Header */}
        <div className="flex items-center justify-between mb-4 px-1">
          <div className="flex items-center gap-2 flex-1 min-w-0 mr-2">
            {getColumnIcon(column.id)}
            {isEditing ? (
              <Input
                ref={inputRef}
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onBlur={handleSaveEdit}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSaveEdit();
                  if (e.key === 'Escape') {
                    setEditTitle(column.title);
                    setIsEditing(false);
                  }
                }}
                className="h-7 text-sm font-semibold uppercase px-2 w-full max-w-50"
              />
            ) : (
              <h3 className="font-semibold text-sm tracking-wide text-foreground uppercase truncate">
                {column.title}
              </h3>
            )}
            <span className="bg-muted/80 text-muted-foreground text-3xs font-bold px-2 py-0.5 rounded-md ml-1 shrink-0">
              {projects.length}
            </span>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-muted-foreground hover:text-foreground shrink-0"
              >
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setIsEditing(true)}>
                Edit Section
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => setIsDeleteModalOpen(true)}
              >
                Delete Section
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Droppable Area */}
        <Droppable droppableId={column.id}>
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`flex-1 overflow-y-auto overflow-x-hidden min-h-37-5 rounded-xl transition-colors scrollbar-hide pb-2 ${
                snapshot.isDraggingOver
                  ? 'bg-muted/30 ring-1 ring-primary/20'
                  : ''
              }`}
            >
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onEditProject={onEditProject}
                  onDeleteProject={onDeleteProject}
                />
              ))}

              {/* Empty State */}
              {projects.length === 0 && (
                <div className="h-32 border-2 border-dashed border-border/80 rounded-xl flex items-center justify-center mb-3 text-xs text-muted-foreground font-medium">
                  {column.id === 'completed'
                    ? 'No completed projects yet'
                    : 'Drag projects here'}
                </div>
              )}

              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>

      <ConfirmDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Confirm Deletion"
        message={`Are you sure you want to delete the "${column.title}" section? This action cannot be undone.`}
      />
    </>
  );
};
