'use client';

import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Button, ErrorState } from '@/components/ui';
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
  const [boardData, setBoardData] = useState<ProjectBoardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(API_ENDPOINTS.projects.base)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load projects');
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setBoardData(data as ProjectBoardData);
      })
      .catch(() => {
        if (!cancelled) setHasError(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const loadProjects = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const res = await fetch(API_ENDPOINTS.projects.base);
      if (!res.ok) throw new Error('Failed to load projects');
      const data = await res.json();
      setBoardData(data as ProjectBoardData);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <ProjectsSkeleton />;
  }

  const handleClearAll = () => {
    setSearchQuery('');
    setFilters({ statuses: [] });
    setSortOption(null);
  };

  const handleCreateProject = async (project: {
    name: string;
    description: string;
    priority: ProjectPriority;
    team: Assignee[];
  }) => {
    try {
      const res = await fetch(API_ENDPOINTS.projects.base, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project),
      });
      if (!res.ok) throw new Error('Failed to create project');
      await loadProjects();
    } catch {
      // Keep the modal closed; the next load will surface errors via the error state
    }
  };

  if (hasError || !boardData) {
    return (
      <div className="flex flex-col h-full space-y-6 pb-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Projects
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your ongoing projects and track progress.
          </p>
        </div>
        <div className="bg-card rounded-2xl border border-border shadow-sm">
          <ErrorState
            title="Failed to load projects"
            description="We could not load your projects. Please try again."
            onRetry={loadProjects}
          />
        </div>
      </div>
    );
  }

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
        projectsCount={boardData ? Object.keys(boardData.projects).length : 0}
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
