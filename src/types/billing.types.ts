export enum InvoiceStatus {
  PAID = 'PAID',
  REFUNDED = 'REFUNDED',
  PENDING = 'PENDING',
}

export enum SubscriptionTier {
  FREE = 'FREE',
  PRO = 'PRO',
  ENTERPRISE = 'ENTERPRISE',
}

export interface SubscriptionPlan {
  id: string;
  tier: SubscriptionTier;
  name: string;
  price: number;
  interval: 'mo' | 'yr';
  nextBillingDate: string | null;
  seatsIncluded: number;
  apiCredits: number;
  storageGB: number;
}

export interface UsageMetrics {
  apiCalls: number;
  apiLimit: number;
  seatsUsed: number;
  seatsLimit: number;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'bank' | 'paypal';
  last4: string;
  expiryMonth: number;
  expiryYear: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  status: InvoiceStatus;
  amount: number;
  billingDate: string;
  downloadUrl?: string;
}

export interface BillingDataResponse {
  plan: SubscriptionPlan | null;
  usage: UsageMetrics | null;
  paymentMethod: PaymentMethod | null;
  invoices: Invoice[];
}
