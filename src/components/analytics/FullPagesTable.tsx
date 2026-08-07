'use client';

import { useState, useMemo } from 'react';
import { TopPageItem } from '@/types';
import { Search, ChevronLeft, ChevronRight, ArrowUpDown, Globe } from 'lucide-react';
import { Button, Input, EmptyState, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui';

type SortConfig = {
  key: keyof TopPageItem;
  direction: 'asc' | 'desc';
} | null;

export const FullPagesTable = ({ data }: { data: TopPageItem[] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>(null);

  const ITEMS_PER_PAGE = 10;

  const handleSort = (key: keyof TopPageItem) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === 'asc'
    ) {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    setCurrentPage(1);
  };

  const processedData = useMemo(() => {
    let filtered = data;

    if (searchQuery) {
      filtered = filtered.filter((page) =>
        page.url.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortConfig) {
      filtered = [...filtered].sort((a, b) => {
        if (sortConfig.key === 'goalCompletion') {
          return sortConfig.direction === 'asc'
            ? a.goalCompletion - b.goalCompletion
            : b.goalCompletion - a.goalCompletion;
        }
        if (sortConfig.key === 'visitors') {
          // parse commas for sorting visitors numerically
          const valA = parseInt(String(a.visitors).replace(/,/g, ''), 10) || 0;
          const valB = parseInt(String(b.visitors).replace(/,/g, ''), 10) || 0;
          return sortConfig.direction === 'asc' ? valA - valB : valB - valA;
        }
        return 0; // Other columns no complex sort needed for now
      });
    }

    return filtered;
  }, [data, searchQuery, sortConfig]);

  const totalPages = Math.ceil(processedData.length / ITEMS_PER_PAGE);
  const visiblePages = processedData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="bg-card text-card-foreground rounded-2xl shadow-sm border border-border overflow-hidden flex flex-col h-full min-h-150">
      <div className="p-5 lg:p-6 border-b border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-lg tracking-tight">
            Detailed Performance Records
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Analyze traffic and goal conversions for all indexed URLs.
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by URL..."
            className="pl-9 h-9 w-full bg-muted/50 border-border rounded-lg"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      <div className="flex-1 overflow-x-auto">
        <Table className="w-full text-left text-sm whitespace-nowrap">
          <TableHeader className="bg-muted/30 text-muted-foreground border-b border-border">
            <TableRow>
              <TableHead className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider uppercase">
                Page URL
              </TableHead>
              <TableHead
                className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider uppercase cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => handleSort('visitors')}
              >
                <div className="flex items-center gap-1">
                  Visitors
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </TableHead>
              <TableHead className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider uppercase">
                Avg. Time
              </TableHead>
              <TableHead
                className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider uppercase cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => handleSort('goalCompletion')}
              >
                <div className="flex items-center gap-1">
                  Goal Completion
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border">
            {visiblePages.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="p-0">
                  <EmptyState
                    icon={data.length === 0 ? Globe : Search}
                    title={
                      data.length === 0
                        ? 'No pages tracked yet'
                        : 'No pages found'
                    }
                    description={
                      data.length === 0
                        ? 'Performance data will appear here once pages receive their first visitors.'
                        : 'No pages match your search criteria. Try a different term.'
                    }
                  />
                </TableCell>
              </TableRow>
            ) : (
              visiblePages.map((page, i) => (
                <TableRow key={i} className="hover:bg-muted/30 transition-colors">
                  <TableCell className="px-5 lg:px-6 py-4 font-medium text-foreground">
                    {page.url}
                  </TableCell>
                  <TableCell className="px-5 lg:px-6 py-4 text-muted-foreground">
                    {page.visitors}
                  </TableCell>
                  <TableCell className="px-5 lg:px-6 py-4 text-muted-foreground">
                    {page.avgTime}
                  </TableCell>
                  <TableCell className="px-5 lg:px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${page.goalCompletion}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-foreground w-8">
                        {page.goalCompletion}%
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="p-4 border-t border-border flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
        <span>
          Showing {visiblePages.length} of {processedData.length} pages
          {totalPages > 1 && ` (Page ${currentPage} of ${totalPages})`}
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-md cursor-pointer"
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-md cursor-pointer"
            disabled={currentPage >= totalPages || totalPages === 0}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
