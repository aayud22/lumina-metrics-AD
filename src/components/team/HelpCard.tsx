import React from 'react';
import { Card } from '@/components/ui';
import { Headset } from 'lucide-react';
import { Button } from '@/components/ui';

export const HelpCard: React.FC = () => {
  return (
    <Card className="flex flex-col items-center text-center bg-card border-border p-6 mt-6">
      <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3">
        <Headset className="w-5 h-5 text-muted-foreground" />
      </div>
      <h4 className="text-sm font-semibold text-foreground mb-2">Need help with roles?</h4>
      <p className="text-2xs text-muted-foreground leading-relaxed mb-4 max-w-50">
        Read our documentation on Role Based Access Control (RBAC).
      </p>
      <Button variant="link" className="p-0 h-auto text-xs font-semibold text-foreground hover:text-indigo-400 transition-colors">
        View Documentation →
      </Button>
    </Card>
  );
};
