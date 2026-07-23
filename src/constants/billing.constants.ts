import { BillingDataResponse, InvoiceStatus, SubscriptionTier } from '../types/billing.types';

export const MOCK_BILLING_DATA: BillingDataResponse = {
  plan: {
    id: 'plan_ent_growth',
    tier: SubscriptionTier.ENTERPRISE,
    name: 'Enterprise Growth',
    price: 499,
    interval: 'mo',
    nextBillingDate: '2023-10-12T00:00:00Z',
    seatsIncluded: 50,
    apiCredits: 1000000,
    storageGB: 500,
  },
  usage: {
    apiCalls: 820442,
    apiLimit: 1000000,
    seatsUsed: 34,
    seatsLimit: 50,
  },
  paymentMethod: {
    id: 'pm_card_1',
    type: 'card',
    last4: '4242',
    expiryMonth: 12,
    expiryYear: 26,
  },
  invoices: [
    {
      id: 'inv_009',
      invoiceNumber: 'INV-2023-009',
      status: InvoiceStatus.PAID,
      amount: 499,
      billingDate: '2023-09-12T00:00:00Z',
    },
    {
      id: 'inv_008',
      invoiceNumber: 'INV-2023-008',
      status: InvoiceStatus.PAID,
      amount: 499,
      billingDate: '2023-08-12T00:00:00Z',
    },
    {
      id: 'inv_007',
      invoiceNumber: 'INV-2023-007',
      status: InvoiceStatus.PAID,
      amount: 499,
      billingDate: '2023-07-12T00:00:00Z',
    },
    {
      id: 'inv_006',
      invoiceNumber: 'INV-2023-006',
      status: InvoiceStatus.REFUNDED,
      amount: -499,
      billingDate: '2023-06-25T00:00:00Z',
    },
  ],
};
