import React from 'react';
import { Headset } from 'lucide-react';
import { Card, Button } from '@/components/ui';

export const BillingSupportBanner: React.FC = () => {
  return (
    <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-card border-border p-6 sm:px-8 sm:py-6">
      <div className="flex items-start sm:items-center gap-4">
        <div className="bg-muted p-2.5 rounded-full shrink-0 border border-border">
          <Headset className="w-5 h-5 text-muted-foreground" />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-bold text-foreground">Need help with your enterprise billing?</h3>
          <p className="text-sm text-muted-foreground leading-snug">
            Our dedicated account managers are ready to assist you with custom quotes and seat management.
          </p>
        </div>
      </div>
      <Button variant="secondary" className="shrink-0 bg-muted text-foreground hover:bg-muted/80 font-semibold border border-border">
        Contact Support
      </Button>
    </Card>
  );
};
