'use client';

import {
  Input,
  Button,
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  Tooltip,
} from '@/components/ui';
import {
  ProjectStatus,
  ProjectSortOption,
  ProjectFilterCriteria,
} from '@/types/project.types';
import { Search, Filter, ArrowUpDown, X } from 'lucide-react';

interface BoardFiltersProps {
  onSearch: (query: string) => void;
  filters: ProjectFilterCriteria;
  onFilterChange: (filters: ProjectFilterCriteria) => void;
  sortOption: ProjectSortOption;
  onSortChange: (sort: ProjectSortOption) => void;
  onClearAll: () => void;
  searchQuery: string;
  projectsCount?: number;
}

const statuses: ProjectStatus[] = ['pending', 'in-progress', 'completed'];

export const BoardFilters = ({
  onSearch,
  filters,
  onFilterChange,
  sortOption,
  onSortChange,
  onClearAll,
  searchQuery,
  projectsCount = 0,
}: BoardFiltersProps) => {
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value);
  };

  const toggleStatus = (s: ProjectStatus) => {
    const newStatuses = filters.statuses.includes(s)
      ? filters.statuses.filter((x) => x !== s)
      : [...filters.statuses, s];
    onFilterChange({ statuses: newStatuses });
  };

  const activeFiltersCount = filters.statuses.length;
  const isFiltering =
    activeFiltersCount > 0 || sortOption !== null || searchQuery !== '';
  const hasData = projectsCount > 0;

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Search Input */}
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          value={searchQuery}
          onChange={handleSearch}
          disabled={!hasData}
          placeholder={hasData ? "Search projects..." : "No projects available to search"}
          className="pl-9 h-10 bg-card border-border shadow-sm disabled:opacity-50 disabled:pointer-events-none"
        />
      </div>

      {/* Filter Buttons */}
      <div className="flex items-center gap-2">
        <Tooltip content="No projects available to filter" disabled={hasData}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                disabled={!hasData}
                className={`gap-2 h-10 shadow-sm bg-card disabled:opacity-50 disabled:pointer-events-none ${activeFiltersCount > 0 ? 'border-primary/50 text-primary' : ''}`}
              >
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filter</span>
                {activeFiltersCount > 0 && (
                  <span className="flex items-center justify-center bg-primary text-primary-foreground text-3xs w-4 h-4 rounded-full ml-1">
                    {activeFiltersCount}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Project Status</DropdownMenuLabel>
              {statuses.map((s) => (
                <DropdownMenuCheckboxItem
                  key={s}
                  className="capitalize"
                  checked={filters.statuses.includes(s)}
                  onCheckedChange={() => toggleStatus(s)}
                >
                  {s.replace('-', ' ')}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </Tooltip>

        <Tooltip content="No projects available to sort" disabled={hasData}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                disabled={!hasData}
                className={`gap-2 h-10 shadow-sm bg-card disabled:opacity-50 disabled:pointer-events-none ${sortOption ? 'border-primary/50 text-primary' : ''}`}
              >
                <ArrowUpDown className="w-4 h-4" />
                <span className="hidden sm:inline">
                  Sort {sortOption ? `: ${sortOption}` : ''}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem
                onClick={() =>
                  onSortChange(sortOption === 'Due Date' ? null : 'Due Date')
                }
              >
                Due Date {sortOption === 'Due Date' && '✓'}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  onSortChange(sortOption === 'Progress' ? null : 'Progress')
                }
              >
                Progress {sortOption === 'Progress' && '✓'}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  onSortChange(
                    sortOption === 'Alphabetical' ? null : 'Alphabetical'
                  )
                }
              >
                Alphabetical {sortOption === 'Alphabetical' && '✓'}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Tooltip>

        {isFiltering && (
          <Button
            variant="ghost"
            className="h-10 text-muted-foreground hover:text-foreground gap-2"
            onClick={onClearAll}
          >
            <X className="w-4 h-4" />
            Clear
          </Button>
        )}
      </div>
    </div>
  );
};
