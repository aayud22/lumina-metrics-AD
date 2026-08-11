import React, { useState, useMemo } from 'react';
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Card, Button, Tooltip } from '@/components/ui';
import { TeamMemberRow } from './TeamMemberRow';
import { TeamMember } from '@/types/team.types';
import { ChevronDown, Check, ListFilter } from 'lucide-react';
import { PendingInvitesBanner } from './PendingInvitesBanner';

interface TeamListProps {
  members: TeamMember[];
  setMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
}

type TabType = 'active' | 'pending' | 'deactivated';
type SortType = 'recently_active' | 'name_asc' | 'name_desc';

export const TeamList: React.FC<TeamListProps> = ({ members, setMembers }) => {
  const [activeTab, setActiveTab] = useState<TabType>('active');
  const [sortOption, setSortOption] = useState<SortType>('recently_active');
  const hasData = members && members.length > 0;

  const counts = {
    active: members.filter(m => m.accountStatus === 'active').length,
    pending: members.filter(m => m.accountStatus === 'pending').length,
    deactivated: members.filter(m => m.accountStatus === 'deactivated').length,
  };

  const filteredMembers = useMemo(() => {
    let list = members.filter(m => m.accountStatus === activeTab);
    
    // Sort logic
    list = [...list].sort((a, b) => {
      if (sortOption === 'name_asc') return a.name.localeCompare(b.name);
      if (sortOption === 'name_desc') return b.name.localeCompare(a.name);
      // default: recently_active
      return new Date(b.lastActiveDate).getTime() - new Date(a.lastActiveDate).getTime();
    });

    return list;
  }, [members, activeTab, sortOption]);

  const sortLabels: Record<SortType, string> = {
    recently_active: 'Recently Active',
    name_asc: 'Name A-Z',
    name_desc: 'Name Z-A'
  };

  return (
    <Card className="flex flex-col bg-transparent sm:bg-card border-transparent sm:border-border overflow-hidden shadow-none sm:shadow-sm rounded-xl p-6">
      
      {/* Mobile Header (Image 3 match) */}
      <div className="flex sm:hidden items-center justify-between mb-4">
        <div className="flex flex-col">
          <h1 className="text-28 font-bold text-foreground tracking-tight leading-tight">Team</h1>
          <span className="text-15 text-muted-foreground font-medium">{counts.active} Active Members</span>
        </div>
        
        <Tooltip content="No data available to filter" disabled={hasData}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                disabled={!hasData}
                className="h-10 w-10 text-muted-foreground hover:text-foreground hover:bg-muted/50 -mr-2 disabled:opacity-50 disabled:pointer-events-none"
              >
                <ListFilter className="w-6 h-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-card border-border">
              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Filter View
              </div>
              <DropdownMenuItem onClick={() => setActiveTab('active')} className="cursor-pointer focus:bg-muted flex items-center justify-between">
                Active Members
                {activeTab === 'active' && <Check className="w-4 h-4 text-primary" />}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setActiveTab('pending')} className="cursor-pointer focus:bg-muted flex items-center justify-between">
                Pending Invites
                {activeTab === 'pending' && <Check className="w-4 h-4 text-primary" />}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setActiveTab('deactivated')} className="cursor-pointer focus:bg-muted flex items-center justify-between">
                Deactivated
                {activeTab === 'deactivated' && <Check className="w-4 h-4 text-primary" />}
              </DropdownMenuItem>

              <div className="my-1 h-px bg-border" />

              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Sort By
              </div>
              {(Object.keys(sortLabels) as SortType[]).map((key) => (
                <DropdownMenuItem 
                  key={key}
                  onClick={() => setSortOption(key)}
                  className="flex items-center justify-between text-xs text-foreground cursor-pointer focus:bg-muted"
                >
                  {sortLabels[key]}
                  {sortOption === key && <Check className="w-4 h-4 text-primary" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </Tooltip>
      </div>

      {/* Tabs and Sort (Hidden on Mobile to match Image 3) */}
      <div className="hidden sm:flex flex-col lg:flex-row lg:items-center justify-between border-b border-border bg-muted/20 px-6 py-4 gap-4">
        <div className="flex overflow-x-auto scrollbar-hide bg-muted/30 p-1 rounded-xl border border-border/50 backdrop-blur-sm self-start lg:self-auto max-w-full">
          <Button 
            size="sm"
            onClick={() => setActiveTab('active')}
            variant={activeTab === 'active' ? 'secondary' : 'ghost'}
            className={`rounded-lg whitespace-nowrap shrink-0 ${
              activeTab === 'active' 
                ? 'shadow-sm' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Active Members
            <span className={`ml-2 inline-flex items-center justify-center px-2 py-0.5 rounded-full text-3xs font-bold ${activeTab === 'active' ? 'bg-background text-foreground' : 'bg-muted text-muted-foreground'}`}>
              {counts.active}
            </span>
          </Button>
          
          <Button 
            size="sm"
            onClick={() => setActiveTab('pending')}
            variant={activeTab === 'pending' ? 'secondary' : 'ghost'}
            className={`rounded-lg whitespace-nowrap shrink-0 ${
              activeTab === 'pending' 
                ? 'shadow-sm' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Pending Invites
            <span className={`ml-2 inline-flex items-center justify-center px-2 py-0.5 rounded-full text-3xs font-bold ${activeTab === 'pending' ? 'bg-background text-foreground' : 'bg-muted text-muted-foreground'}`}>
              {counts.pending}
            </span>
          </Button>

          <Button 
            size="sm"
            onClick={() => setActiveTab('deactivated')}
            variant={activeTab === 'deactivated' ? 'secondary' : 'ghost'}
            className={`rounded-lg whitespace-nowrap shrink-0 ${
              activeTab === 'deactivated' 
                ? 'shadow-sm' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Deactivated
            <span className={`ml-2 inline-flex items-center justify-center px-2 py-0.5 rounded-full text-3xs font-bold ${activeTab === 'deactivated' ? 'bg-background text-foreground' : 'bg-muted text-muted-foreground'}`}>
              {counts.deactivated}
            </span>
          </Button>
        </div>
        
        <div className="flex items-center self-start lg:self-auto">
          <Tooltip content="No data available to sort" disabled={hasData}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  disabled={!hasData}
                  className="h-8 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors outline-none px-2 disabled:opacity-50 disabled:pointer-events-none"
                >
                  Sort by: <span className="font-semibold text-foreground">{sortLabels[sortOption]}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40 bg-card border-border">
                {(Object.keys(sortLabels) as SortType[]).map((key) => (
                  <DropdownMenuItem 
                    key={key}
                    onClick={() => setSortOption(key)}
                    className="flex items-center justify-between text-xs text-foreground cursor-pointer focus:bg-muted"
                  >
                    {sortLabels[key]}
                    {sortOption === key && <Check className="w-3.5 h-3.5 text-primary" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </Tooltip>
        </div>
      </div>

      {/* Members List */}
      <div className="flex flex-col p-0 sm:p-6">
        <div className="flex flex-col">
          {filteredMembers?.length > 0 ? (
            filteredMembers?.map(member => (
              <TeamMemberRow key={member.id} member={member} setMembers={setMembers} />
            ))
          ) : (
            <div className="py-8 text-center text-sm text-muted-foreground">
              No members found in this category.
            </div>
          )}
        </div>
        
        {/* Only show pending invites banner if there are actually pending invites, and we are not on the pending tab itself */}
        {counts.pending > 0 && activeTab !== 'pending' && (
          <PendingInvitesBanner count={counts.pending} onManage={() => setActiveTab('pending')} />
        )}
      </div>
      
    </Card>
  );
};
