import { ChartColumn } from 'lucide-react';
import { EmptyState } from '@/components/ui';

export const ChartEmptyState = () => {
  return (
    <EmptyState
      icon={ChartColumn}
      title="No data available"
      description="There's nothing to display for this period yet. Check back once data is collected."
      className="h-full w-full"
    />
  );
};
