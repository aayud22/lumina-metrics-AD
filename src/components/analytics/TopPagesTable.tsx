'use client';

import Link from 'next/link';
import { TopPageItem } from '@/types';
import { EmptyState, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui';
import { ROUTES } from '@/constants/routes';
import { Globe } from 'lucide-react';

export const TopPagesTable = ({ pages }: { pages: TopPageItem[] }) => {
  return (
    <div className="bg-card text-card-foreground rounded-2xl shadow-sm border border-border overflow-hidden h-full flex flex-col">
      <div className="p-5 lg:p-6 border-b border-border flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-base sm:text-lg tracking-tight">
            Top Performing Pages
          </h3>
        </div>
        <Link
          href={ROUTES.dashboard.analytics.performingPages}
          className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors cursor-pointer"
        >
          View All
        </Link>
      </div>
      <div className="flex-1 overflow-x-auto">
        <Table className="w-full text-left text-sm whitespace-nowrap">
          <TableHeader className="bg-muted/30 text-muted-foreground border-b border-border">
            <TableRow>
              <TableHead className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider">
                Page URL
              </TableHead>
              <TableHead className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider">
                Visitors
              </TableHead>
              <TableHead className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider">
                Avg. Time
              </TableHead>
              <TableHead className="px-5 lg:px-6 py-4 font-semibold text-xs tracking-wider">
                Goal Completion
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border">
            {pages.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="p-0">
                  <EmptyState
                    icon={Globe}
                    title="No pages tracked yet"
                    description="Performance data will appear here once pages receive their first visitors."
                  />
                </TableCell>
              </TableRow>
            ) : (
              pages.map((page, i) => (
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
                    <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${page.goalCompletion}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-foreground">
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
    </div>
  );
};
