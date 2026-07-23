'use client';

import { useState, useEffect } from 'react';
import { generateId } from '@/lib';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui';
import { initialProjectData } from '@/lib/projectBoardData';
import { ProjectsSkeleton } from '@/components/dashboard/skeletons';
import {
  BoardFilters,
  ProjectBoard,
  NewProjectModal,
} from '@/components/projectsBoard';
import {
  ProjectFilterCriteria,
  ProjectSortOption,
  ProjectBoardData,
  ProjectStatus,
  ProjectPriority,
  Assignee,
} from '@/types/project.types';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

const ProjectsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortOption, setSortOption] = useState<ProjectSortOption>(null);
  const [filters, setFilters] = useState<ProjectFilterCriteria>({
    statuses: [],
  });
  const [boardData, setBoardData] =
    useState<ProjectBoardData>(initialProjectData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch(API_ENDPOINTS.projects.base);
        if (res.ok) {
          const data = await res.json();
          setBoardData(data);
        }
      } catch {
        // Keep using mock data on error
      } finally {
        setIsLoading(false);
      }
    }
    fetchProjects();
  }, []);

  if (isLoading) {
    return <ProjectsSkeleton />;
  }

  const handleClearAll = () => {
    setSearchQuery('');
    setFilters({ statuses: [] });
    setSortOption(null);
  };

  const handleCreateProject = (project: {
    name: string;
    description: string;
    priority: ProjectPriority;
    team: Assignee[];
  }) => {
    const newId = generateId('proj');

    // Default to 'pending' column since the modal no longer specifies a status
    let targetColumnId = 'pending';
    if (!boardData.columns[targetColumnId]) {
      targetColumnId = boardData.columnOrder[0];
    }

    const newProject = {
      id: newId,
      name: project.name,
      description: project.description,
      status: 'pending' as ProjectStatus,
      priority: project.priority,
      progress: 0,
      team: project.team,
      columnId: targetColumnId,
    };

    const targetColumn = boardData.columns[targetColumnId];

    setBoardData((prev) => ({
      ...prev,
      projects: { ...prev.projects, [newId]: newProject },
      columns: {
        ...prev.columns,
        [targetColumnId]: {
          ...targetColumn,
          projectIds: [newId, ...targetColumn.projectIds], // Add to top of the column
        },
      },
    }));
  };

  return (
    <div className="flex flex-col h-full space-y-6 pb-2">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Projects
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your ongoing projects and track progress.
          </p>
        </div>
        <Button
          className="shrink-0 gap-2 shadow-md shadow-primary/20"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={16} />
          New Project
        </Button>
      </div>

      <BoardFilters
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
        filters={filters}
        onFilterChange={setFilters}
        sortOption={sortOption}
        onSortChange={setSortOption}
        onClearAll={handleClearAll}
      />

      <ProjectBoard
        data={boardData}
        onDataChange={setBoardData}
        searchQuery={searchQuery}
        filters={filters}
        sortOption={sortOption}
      />

      <NewProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateProject}
      />
    </div>
  );
};

export default ProjectsPage;
