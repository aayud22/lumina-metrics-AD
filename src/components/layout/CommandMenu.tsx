'use client';

import * as React from 'react';
import {
  Input,
  Dialog,
  EmptyState,
  DialogTitle,
  DialogHeader,
  DialogContent,
  Button,
} from '@/components/ui';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { commandMenuActions as actions } from '@/constants/navigation';
export const CommandMenu = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  const router = useRouter();
  const [search, setSearch] = React.useState('');

  const filteredActions =
    search === ''
      ? actions
      : actions.filter((action) =>
          action.name.toLowerCase().includes(search.toLowerCase())
        );

  const handleSelect = (href: string) => {
    if (href !== '#') {
      router.push(href);
    }
    onOpenChange(false);
    setSearch('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-125 p-0 overflow-hidden gap-0">
        <DialogHeader className="p-0 border-b border-border/50">
          <DialogTitle className="sr-only">Search Command Menu</DialogTitle>
          <div className="flex items-center px-4">
            <Search className="w-5 h-5 text-muted-foreground shrink-0" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Type a command or search..."
              className="border-0 shadow-none focus-visible:ring-0 h-14 text-base rounded-none bg-transparent"
            />
          </div>
        </DialogHeader>
        <div className="max-h-75 overflow-y-auto p-2">
          {filteredActions.length === 0 ? (
            <div className="py-6">
              <EmptyState
                icon={Search}
                title="No results found"
                description="We couldn't find anything matching your search."
                className="p-4"
              />
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              <p className="px-2 py-1 text-xs font-semibold text-muted-foreground">
                Suggestions
              </p>
              {filteredActions.map((action) => (
                <Button
                  key={action.id}
                  variant="ghost"
                  onClick={() => handleSelect(action.href)}
                  className="flex justify-start cursor-pointer items-center gap-3 w-full px-2 py-2.5 h-auto rounded-md text-sm transition-colors hover:bg-accent hover:text-accent-foreground text-left font-normal"
                >
                  <action.icon className="w-4 h-4 text-muted-foreground" />
                  {action.name}
                </Button>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
