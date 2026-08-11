import React from 'react';
import { CreditCard } from 'lucide-react';
import { Card, Button, EmptyState } from '@/components/ui';
import { PaymentMethod } from '@/types/billing.types';
import { formatCardExpiry } from '@/utils/billing.utils';

interface PaymentMethodCardProps {
  paymentMethod: PaymentMethod | null;
}

export const PaymentMethodCard: React.FC<PaymentMethodCardProps> = ({ paymentMethod }) => {
  if (!paymentMethod) {
    return (
      <Card className="flex flex-col bg-card border-border p-6 h-full justify-center">
        <h3 className="text-15 font-bold text-foreground mb-4">Active Payment Method</h3>
        <EmptyState
          icon={CreditCard}
          title="No payment method"
          description="Add a payment method to manage billing for your workspace."
        />
      </Card>
    );
  }

  return (
    <Card className="flex flex-col bg-card border-border p-6 h-full justify-center">
      <h3 className="text-15 font-bold text-foreground mb-4">Active Payment Method</h3>
      
      <div className="flex items-center justify-between bg-transparent border border-border/60 rounded-lg p-4">
        <div className="flex items-center gap-4">
          <div className="bg-muted/50 p-2.5 rounded-lg border border-border/50">
            <CreditCard className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-15 font-bold text-foreground tracking-wide">
              •••• {paymentMethod.last4}
            </span>
            <span className="text-sm text-muted-foreground">
              Expires {formatCardExpiry(paymentMethod.expiryMonth, paymentMethod.expiryYear)}
            </span>
          </div>
        </div>
        
        <Button variant="ghost" className="text-sm text-indigo-300 font-medium hover:text-indigo-200 hover:bg-transparent p-0 h-auto">
          Edit
        </Button>
      </div>
    </Card>
  );
};
