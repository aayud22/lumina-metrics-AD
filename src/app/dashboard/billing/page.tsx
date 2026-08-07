'use client';

import React, { useState, useEffect } from 'react';
import {
  BillingHeader,
  CurrentPlanCard,
  UsageMetricsCard,
  PaymentMethodCard,
  InvoiceHistoryTable,
  BillingSupportBanner,
} from '@/components/billing';
import { Toaster } from 'react-hot-toast';
import { BillingSkeleton } from '@/components/dashboard/skeletons';
import { ErrorState } from '@/components/ui';
import type { BillingDataResponse } from '@/types/billing.types';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

const BillingPage = () => {
  const [billingData, setBillingData] = useState<BillingDataResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetch(API_ENDPOINTS.billing)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load billing');
        return res.json();
      })
      .then((data) => {
        if (!cancelled && data.plan) {
          setBillingData({
            plan: {
              ...data.plan,
              nextBillingDate: data.plan.nextBillingDate || new Date().toISOString(),
            },
            usage: data.usage,
            paymentMethod: data.paymentMethod,
            invoices: data.invoices || [],
          });
        }
      })
      .catch(() => {
        if (!cancelled) setHasError(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  if (isLoading) {
    return <BillingSkeleton />;
  }

  if (hasError || !billingData) {
    return (
      <div className="flex flex-col max-w-7xl mx-auto w-full pb-16 pt-2">
        <Toaster position="bottom-right" toastOptions={{ style: { background: '#1F2937', color: '#fff' } }} />
        <BillingHeader />
        <div className="bg-card rounded-2xl border border-border shadow-sm mt-8">
          <ErrorState
            title="Failed to load billing"
            description="We could not load your billing information. Please try again."
            onRetry={() => {
              setIsLoading(true);
              setHasError(false);
              fetch(API_ENDPOINTS.billing)
                .then((res) => {
                  if (!res.ok) throw new Error('Failed to load billing');
                  return res.json();
                })
                .then((data) => {
                  if (data.plan) {
                    setBillingData({
                      plan: {
                        ...data.plan,
                        nextBillingDate: data.plan.nextBillingDate || new Date().toISOString(),
                      },
                      usage: data.usage,
                      paymentMethod: data.paymentMethod,
                      invoices: data.invoices || [],
                    });
                  }
                })
                .catch(() => setHasError(true))
                .finally(() => setIsLoading(false));
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col max-w-7xl mx-auto w-full pb-16 pt-2">
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#1F2937', color: '#fff' } }} />
      <BillingHeader />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <CurrentPlanCard plan={billingData.plan} />
        </div>
        <div className="flex flex-col gap-6">
          <UsageMetricsCard usage={billingData.usage} />
          <PaymentMethodCard paymentMethod={billingData.paymentMethod} />
        </div>
      </div>

      <div className="mb-8">
        <InvoiceHistoryTable invoices={billingData.invoices} />
      </div>

      <div>
        <BillingSupportBanner />
      </div>
    </div>
  );
};

export default BillingPage;
