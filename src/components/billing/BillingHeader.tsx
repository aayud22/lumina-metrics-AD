import React from 'react';

export const BillingHeader: React.FC = () => {
  return (
    <div className="flex flex-col gap-1 mb-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground mb-1">Billing & Usage</h1>
      <p className="text-sm text-muted-foreground">
        Manage your enterprise subscription, payment methods, and monitor real-time resource consumption.
      </p>
    </div>
  );
};
