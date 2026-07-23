'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui';
import { getDetailedPagesData } from '@/lib/mockData';
import { FullPagesTable } from '@/components/analytics';

const PerformingPagesScreen = () => {
  const [timeRange, setTimeRange] = useState<'Real-time' | 'Historical'>(
    'Historical'
  );
  const data = getDetailedPagesData(timeRange);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Performing Pages
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-card border border-border p-1 rounded-xl shadow-sm">
            <Button
              variant="ghost"
              onClick={() => setTimeRange('Real-time')}
              className={`px-4 py-1.5 h-auto text-sm font-medium rounded-lg transition-all ${
                timeRange === 'Real-time'
                  ? 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              Real-time
            </Button>
            <Button
              variant="ghost"
              onClick={() => setTimeRange('Historical')}
              className={`px-4 py-1.5 h-auto text-sm font-medium rounded-lg transition-all ${
                timeRange === 'Historical'
                  ? 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              Historical
            </Button>
          </div>
          <Button
            variant="outline"
            className="gap-2 rounded-xl shadow-sm border-border bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export CSV</span>
          </Button>
        </div>
      </div>

      <div className="w-full">
        <FullPagesTable data={data} />
      </div>
    </div>
  );
};

export default PerformingPagesScreen;
