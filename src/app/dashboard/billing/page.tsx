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
import { MOCK_BILLING_DATA } from '@/constants/billing.constants';
import { BillingSkeleton } from '@/components/dashboard/skeletons';
import type { BillingDataResponse } from '@/types/billing.types';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

const BillingPage = () => {
  const [billingData, setBillingData] = useState<BillingDataResponse>(MOCK_BILLING_DATA);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchBilling() {
      try {
        const res = await fetch(API_ENDPOINTS.billing);
        if (res.ok) {
          const data = await res.json();
          if (data.plan) {
            setBillingData({
              plan: {
                ...data.plan,
                nextBillingDate: data.plan.nextBillingDate || new Date().toISOString(),
              },
              usage: data.usage || MOCK_BILLING_DATA.usage,
              paymentMethod: data.paymentMethod || MOCK_BILLING_DATA.paymentMethod,
              invoices: data.invoices && data.invoices.length > 0 ? data.invoices : MOCK_BILLING_DATA.invoices,
            });
          }
        }
      } catch {
        // Keep using mock data on error
      } finally {
        setIsLoading(false);
      }
    }
    fetchBilling();
  }, []);

  if (isLoading) {
    return <BillingSkeleton />;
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
