import { useRouter } from 'next/navigation';
import { CalendarIcon } from 'lucide-react';
import { Draggable } from '@hello-pangea/dnd';
import { ProjectItem } from '@/types/project.types';
import { getStatusBadgeVariant } from './projectHelpers';
import { Avatar, AvatarFallback, Badge, Progress } from '@/components/ui';
import { ROUTES } from '@/constants/routes';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const router = useRouter();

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
          <div className="flex justify-between items-start">
            <h4 className="text-base font-semibold text-foreground leading-snug">
              {project.name}
            </h4>
            <Badge
              variant={getStatusBadgeVariant(project.status)}
              className="capitalize text-3xs px-2 py-0.5"
            >
              {project.status.replace('-', ' ')}
            </Badge>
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
        </div>
      )}
    </Draggable>
  );
};
