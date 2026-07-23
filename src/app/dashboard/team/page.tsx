'use client';

import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { TeamMember } from '@/types/team.types';
import { MOCK_TEAM_MEMBERS } from '@/constants/team.constants';
import { TeamSkeleton } from '@/components/dashboard/skeletons';
import { TeamPageHeader, TeamList, TeamSidebar } from '@/components/team';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

const TeamPage = () => {
  const [members, setMembers] = useState<TeamMember[]>(MOCK_TEAM_MEMBERS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchTeam() {
      try {
        const res = await fetch(API_ENDPOINTS.team);
        if (res.ok) {
          const data = await res.json();
          if (data.members && data.members.length > 0) {
            setMembers(data.members);
          }
        }
      } catch {
        // Keep using mock data on error
      } finally {
        setIsLoading(false);
      }
    }
    fetchTeam();
  }, []);

  if (isLoading) {
    return <TeamSkeleton />;
  }

  return (
    <div className="flex flex-col max-w-7xl mx-auto w-full pb-10">
      <Toaster position="top-right" theme="dark" />
      
      {/* Header Area */}
      <TeamPageHeader setMembers={setMembers} />

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-2">
        
        {/* Left Content Area (~65-70%) */}
        <div className="lg:col-span-8 flex flex-col">
          <TeamList members={members} setMembers={setMembers} />
        </div>

        {/* Right Sidebar Area (~30-35%) */}
        <div className="lg:col-span-4 flex flex-col">
          <TeamSidebar />
        </div>

      </div>
    </div>
  );
};

export default TeamPage;
