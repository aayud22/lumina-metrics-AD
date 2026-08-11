'use client';

import { useState, useEffect } from 'react';
import {
  ProjectFiles,
  ProjectHeader,
  ProjectStatCard,
  ProjectTeamList,
  ProjectMilestones,
} from '@/components/projectDetails';
import { notFound, useParams } from 'next/navigation';
import { Calendar, CheckSquare, MessageSquare } from 'lucide-react';
import { DashboardSkeleton } from '@/components/dashboard/skeletons';
import { ErrorState } from '@/components/ui';
import type { ProjectDetails } from '@/types/projectDetails.types';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

export default function ProjectDetailsPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const [project, setProject] = useState<ProjectDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    fetch(API_ENDPOINTS.projects.detail(id))
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load project');
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setProject(data as ProjectDetails);
      })
      .catch(() => {
        if (!cancelled) setHasError(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => { cancelled = true; };
  }, [id]);

  const handleUpdateProject = (updatedFields: any) => {
    const statusMap: Record<string, 'PENDING' | 'ON GOING' | 'COMPLETED'> = {
      'pending': 'PENDING',
      'in-progress': 'ON GOING',
      'completed': 'COMPLETED',
    };

    setProject((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        name: updatedFields.name,
        description: updatedFields.description,
        priority: updatedFields.priority,
        status: statusMap[updatedFields.status] || prev.status,
        progress: updatedFields.progress,
        team: updatedFields.team.map((t: any) => ({
          id: t.id,
          name: t.name,
          email: t.email || '',
          avatarUrl: t.avatarUrl,
          initials: t.initials || t.name.slice(0, 2).toUpperCase()
        })),
        totalMembers: updatedFields.team.length,
      };
    });
  };

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (hasError) {
    return (
      <div className="relative flex flex-col gap-8 max-w-7xl mx-auto w-full pb-16">
        <div className="bg-card rounded-2xl border border-border shadow-sm">
          <ErrorState
            title="Failed to load project"
            description="We could not load this project. Please try again."
            onRetry={() => {
              if (!id) return;
              setIsLoading(true);
              setHasError(false);
              fetch(API_ENDPOINTS.projects.detail(id))
                .then((res) => {
                  if (!res.ok) throw new Error('Failed to load project');
                  return res.json();
                })
                .then((data) => setProject(data as ProjectDetails))
                .catch(() => setHasError(true))
                .finally(() => setIsLoading(false));
            }}
          />
        </div>
      </div>
    );
  }

  if (!project) {
    return notFound();
  }

  return (
    <div className="relative flex flex-col gap-8 max-w-7xl mx-auto w-full pb-16">
      {/* Ambient background glow */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-4xl pointer-events-none -z-10" />
      <div className="absolute top-60 right-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-4xl pointer-events-none -z-10" />

      <div className="flex flex-col gap-6">
        {/* Main Project Header Card */}
        <ProjectHeader project={project} onUpdate={handleUpdateProject} />

        {/* Bento Box Grid Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Stats Column (Spans 4 columns on desktop) */}
          <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <ProjectStatCard
              label="Days Left"
              value={project.stats.daysLeft}
              icon={<Calendar className="w-6 h-6" />}
              iconBgClass="bg-green-500/10 text-green-400"
            />
            <ProjectStatCard
              label="Total Task"
              value={project.stats.totalTasks}
              icon={<CheckSquare className="w-6 h-6" />}
              iconBgClass="bg-rose-500/10 text-rose-400"
            />
            <ProjectStatCard
              label="Comments"
              value={project.stats.comments}
              icon={<MessageSquare className="w-6 h-6" />}
              iconBgClass="bg-indigo-500/10 text-indigo-400"
            />
          </div>

          {/* Team List (Spans 6 columns) */}
          <div className="lg:col-span-6">
            <ProjectTeamList team={project.team} />
          </div>

          {/* Files Empty State (Spans 6 columns) */}
          <div className="lg:col-span-6">
            <ProjectFiles />
          </div>
        </div>

        {/* Milestones Table */}
        <ProjectMilestones milestones={project.milestones} />
      </div>
    </div>
  );
}
