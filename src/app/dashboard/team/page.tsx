'use client';

import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { TeamMember, ActivityItem } from '@/types/team.types';
import { TeamSkeleton } from '@/components/dashboard/skeletons';
import { ErrorState } from '@/components/ui';
import { TeamPageHeader, TeamList, TeamSidebar } from '@/components/team';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

interface TeamApiResponse {
  members?: TeamMember[];
  activity?: ActivityItem[];
}

const TeamPage = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(API_ENDPOINTS.team)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load team');
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          const parsed = data as TeamApiResponse;
          setMembers(parsed.members || []);
          setActivity(parsed.activity || []);
        }
      })
      .catch(() => {
        if (!cancelled) setHasError(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const loadTeam = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const res = await fetch(API_ENDPOINTS.team);
      if (!res.ok) throw new Error('Failed to load team');
      const data = (await res.json()) as TeamApiResponse;
      setMembers(data.members || []);
      setActivity(data.activity || []);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <TeamSkeleton />;
  }

  if (hasError) {
    return (
      <div className="flex flex-col max-w-7xl mx-auto w-full pb-10">
        <Toaster position="top-right" theme="dark" />
        <TeamPageHeader setMembers={setMembers} members={members} />
        <div className="bg-card rounded-2xl border border-border shadow-sm">
          <ErrorState
            title="Failed to load team"
            description="We could not load your team directory. Please try again."
            onRetry={loadTeam}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col max-w-7xl mx-auto w-full pb-10">
      <Toaster position="top-right" theme="dark" />

      {/* Header Area */}
      <TeamPageHeader setMembers={setMembers} members={members} />

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-2">

        {/* Left Content Area (~65-70%) */}
        <div className="lg:col-span-8 flex flex-col">
          <TeamList members={members} setMembers={setMembers} />
        </div>

        {/* Right Sidebar Area (~30-35%) */}
        <div className="lg:col-span-4 flex flex-col">
          <TeamSidebar members={members} activity={activity} />
        </div>

      </div>
    </div>
  );
};

export default TeamPage;
