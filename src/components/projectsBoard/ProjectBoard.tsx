import React, { useState, useEffect } from 'react';
import {
  ProjectItem,
  ProjectStatus,
  ProjectBoardData,
  ProjectSortOption,
  ProjectFilterCriteria,
} from '@/types/project.types';
import { Plus } from 'lucide-react';
import { ProjectColumn } from './ProjectColumn';
import { Button, Input } from '@/components/ui';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

interface ProjectBoardProps {
  data: ProjectBoardData;
  onDataChange: (newData: ProjectBoardData) => void;
  searchQuery?: string;
  filters?: ProjectFilterCriteria;
  sortOption?: ProjectSortOption;
}

const generateId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const ProjectBoard = ({
  data,
  onDataChange,
  searchQuery = '',
  filters = { statuses: [] },
  sortOption = null,
}: ProjectBoardProps) => {
  const [isMounted, setIsMounted] = useState(false);
  const [isAddingColumn, setIsAddingColumn] = useState(false);
  const [newColumnName, setNewColumnName] = useState('');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return;

    const startColumn =
      data.columns[source.droppableId as keyof typeof data.columns];
    const finishColumn =
      data.columns[destination.droppableId as keyof typeof data.columns];

    if (startColumn === finishColumn) {
      const newProjectIds = Array.from(startColumn.projectIds);
      newProjectIds.splice(source.index, 1);
      newProjectIds.splice(destination.index, 0, draggableId);
      const newColumn = { ...startColumn, projectIds: newProjectIds };
      onDataChange({
        ...data,
        columns: { ...data.columns, [newColumn.id]: newColumn },
      });
      return;
    }

    const startProjectIds = Array.from(startColumn.projectIds);
    startProjectIds.splice(source.index, 1);
    const newStartColumn = { ...startColumn, projectIds: startProjectIds };

    const finishProjectIds = Array.from(finishColumn.projectIds);
    finishProjectIds.splice(destination.index, 0, draggableId);
    const newFinishColumn = { ...finishColumn, projectIds: finishProjectIds };

    // When dragged to a new column, theoretically we should update the project's status
    // For this mock board, column ID maps loosely to status if it's one of the defaults
    const newStatus =
      finishColumn.id === 'pending' ||
      finishColumn.id === 'in-progress' ||
      finishColumn.id === 'completed'
        ? finishColumn.id
        : data.projects[draggableId].status;

    const updatedProject = {
      ...data.projects[draggableId],
      columnId: finishColumn.id,
      status: newStatus as ProjectStatus,
    };

    onDataChange({
      ...data,
      projects: { ...data.projects, [draggableId]: updatedProject },
      columns: {
        ...data.columns,
        [newStartColumn.id]: newStartColumn,
        [newFinishColumn.id]: newFinishColumn,
      },
    });

    fetch(API_ENDPOINTS.projects.detail(draggableId), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        columnId: finishColumn.id,
        status: newStatus,
      }),
    }).catch(() => {});
  };

  const handleAddColumn = () => {
    if (!newColumnName.trim()) {
      setIsAddingColumn(false);
      return;
    }
    const newId = generateId('col');
    const newCol = { id: newId, title: newColumnName, projectIds: [] };
    onDataChange({
      ...data,
      columns: { ...data.columns, [newId]: newCol },
      columnOrder: [...data.columnOrder, newId],
    });
    setNewColumnName('');
    setIsAddingColumn(false);
  };

  const handleEditSection = (columnId: string, newTitle: string) => {
    onDataChange({
      ...data,
      columns: {
        ...data.columns,
        [columnId]: {
          ...data.columns[columnId as keyof typeof data.columns],
          title: newTitle,
        },
      },
    });
  };

  const handleDeleteSection = (columnId: string) => {
    const newColumns = { ...data.columns };
    delete newColumns[columnId as keyof typeof newColumns];

    onDataChange({
      ...data,
      columns: newColumns,
      columnOrder: data.columnOrder.filter((id) => id !== columnId),
    });
  };

  const handleEditProject = (id: string, updated: Partial<ProjectItem>) => {
    const original = data.projects[id];
    if (!original) return;
    const newProject = { ...original, ...updated } as ProjectItem;

    let newColumns = { ...data.columns };
    if (updated.columnId && updated.columnId !== original.columnId) {
      const oldCol = data.columns[original.columnId as keyof typeof data.columns];
      const newCol = data.columns[updated.columnId as keyof typeof data.columns];
      newColumns = {
        ...newColumns,
        [oldCol.id]: {
          ...oldCol,
          projectIds: oldCol.projectIds.filter((pid) => pid !== id),
        },
        [newCol.id]: {
          ...newCol,
          projectIds: [...newCol.projectIds, id],
        },
      };
    }

    onDataChange({
      ...data,
      projects: {
        ...data.projects,
        [id]: newProject,
      },
      columns: newColumns,
    });
  };

  const handleDeleteProject = (id: string) => {
    const newProjects = { ...data.projects };
    delete newProjects[id];

    const newColumns = { ...data.columns };
    Object.keys(newColumns).forEach((colId) => {
      const col = newColumns[colId as keyof typeof newColumns];
      newColumns[colId as keyof typeof newColumns] = {
        ...col,
        projectIds: col.projectIds.filter((pid) => pid !== id),
      };
    });

    onDataChange({
      ...data,
      projects: newProjects,
      columns: newColumns,
    });
  };

  if (!isMounted) return null;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-6 h-[calc(100vh-280px)] overflow-x-auto pb-4 scrollbar-hide">
        {data.columnOrder.map((columnId) => {
          const column = data.columns[columnId as keyof typeof data.columns];
          let projects = column.projectIds.map((id) => data.projects[id]);

          // Filter
          projects = projects.filter((project) => {
            const matchesSearch =
              searchQuery === '' ||
              project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              project.description
                ?.toLowerCase()
                .includes(searchQuery.toLowerCase());

            const matchesStatus =
              filters.statuses.length === 0 ||
              filters.statuses.includes(project.status);

            return matchesSearch && matchesStatus;
          });

          // Sort
          if (sortOption) {
            projects.sort((a, b) => {
              if (sortOption === 'Progress') {
                return b.progress - a.progress;
              } else if (sortOption === 'Alphabetical') {
                return a.name.localeCompare(b.name);
              }
              return 0;
            });
          }

          return (
            <ProjectColumn
              key={column.id}
              column={column}
              projects={projects}
              onEditSection={handleEditSection}
              onDeleteSection={handleDeleteSection}
              onEditProject={handleEditProject}
              onDeleteProject={handleDeleteProject}
            />
          );
        })}

        {/* Add Column Button */}
        <div className="flex flex-col w-85 shrink-0 h-full max-h-full">
          {isAddingColumn ? (
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col h-full">
              <Input
                autoFocus
                placeholder="Section name (e.g. On Hold)"
                value={newColumnName}
                onChange={(e) => setNewColumnName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddColumn();
                  if (e.key === 'Escape') setIsAddingColumn(false);
                }}
                className="mb-3 h-10 text-sm bg-background"
              />
              <div className="flex justify-end gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsAddingColumn(false)}
                >
                  Cancel
                </Button>
                <Button size="sm" onClick={handleAddColumn}>
                  Create Section
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="outline"
              className="w-full h-full border-dashed border-2 bg-muted/10 border-border/60 hover:border-primary/40 hover:bg-muted/30 text-muted-foreground hover:text-foreground rounded-xl transition-all flex flex-col items-center justify-center gap-3 group"
              onClick={() => setIsAddingColumn(true)}
            >
              <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center group-hover:scale-110 group-hover:border-primary/50 group-hover:text-primary transition-all shadow-sm">
                <Plus className="w-5 h-5" />
              </div>
              <span className="font-medium text-sm">Add New Section</span>
            </Button>
          )}
        </div>
      </div>
    </DragDropContext>
  );
};
