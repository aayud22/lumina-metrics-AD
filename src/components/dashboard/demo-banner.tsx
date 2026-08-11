'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useDemo } from '@/hooks/useDemo';
import { ROUTES } from '@/constants/routes';

export function DemoBanner() {
  const { isDemo } = useDemo();
  const [dismissed, setDismissed] = useState(false);

  if (!isDemo || dismissed) return null;

  return (
    <div className="flex items-center justify-between gap-3 border-b border-primary/30 bg-linear-to-r from-primary/20 via-primary/10 to-primary/20 px-4 py-3 lg:px-8 shadow-md shadow-primary/25">
      <div className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-foreground">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
        </span>
        <p className="truncate">You&apos;re viewing a demo with sample data.</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Link href={ROUTES.signup}>
          <Button
            size="sm"
            className="h-8 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-sm shadow-primary/40 transition-shadow hover:bg-primary/90 hover:shadow-primary/50"
          >
            <span className="sm:hidden">Sign up</span>
            <span className="hidden sm:inline">
              Sign up to create your own workspace
            </span>
          </Button>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-lg text-muted-foreground hover:bg-background/60 hover:text-foreground"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss demo banner"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
