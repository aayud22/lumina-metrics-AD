import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { isDemoActive } from '@/lib/demo';
import { demoBilling } from '@/lib/demo-data';
import type { InvoiceStatus, SubscriptionTier } from '@/types/billing.types';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) return NextResponse.json(demoBilling);
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Read-only: return exactly what the user has. When there is no row yet,
    // the matching field is `null` so the UI can render a proper empty state.
    // Never create default plans / usage / payment methods on read.
    const subscriptionResult = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    const usageResult = await supabase
      .from('usage_metrics')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    const paymentResult = await supabase
      .from('payment_methods')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    let subscription = subscriptionResult.data ?? null;
    let usage = usageResult.data ?? null;
    let paymentMethod = paymentResult.data ?? null;

    // The old "get or create" logic (removed) auto-provisioned a placeholder
    // "Enterprise Growth" plan @ $499 plus usage + payment rows for accounts
    // with no real billing data. Self-heal: when that exact legacy signature is
    // present, purge the rows and report an empty state so a real user with no
    // actual usage or payment method never sees fabricated billing data.
    const isLegacyPlaceholder =
      subscription?.tier === 'ENTERPRISE' &&
      subscription?.name === 'Enterprise Growth' &&
      Number(subscription?.price) === 499 &&
      subscription?.interval === 'mo' &&
      subscription?.seats_included === 50 &&
      subscription?.api_credits === 1000000 &&
      subscription?.storage_gb === 500;

    if (isLegacyPlaceholder) {
      await Promise.all([
        supabase.from('subscriptions').delete().eq('user_id', user.id),
        supabase.from('usage_metrics').delete().eq('user_id', user.id),
        supabase.from('payment_methods').delete().eq('user_id', user.id),
      ]);
      subscription = null;
      usage = null;
      paymentMethod = null;
    }

    const { data: invoices, error: invoicesError } = await supabase
      .from('invoices')
      .select('*')
      .eq('user_id', user.id)
      .order('billing_date', { ascending: false });
    if (invoicesError) throw invoicesError;

    return NextResponse.json({
      plan: subscription
        ? {
            id: subscription.id,
            tier: subscription.tier as SubscriptionTier,
            name: subscription.name,
            price: Number(subscription.price),
            interval: subscription.interval as 'mo' | 'yr',
            nextBillingDate: subscription.next_billing_date ?? null,
            seatsIncluded: subscription.seats_included,
            apiCredits: subscription.api_credits,
            storageGB: subscription.storage_gb,
          }
        : null,
      usage: usage
        ? {
            apiCalls: usage.api_calls,
            apiLimit: usage.api_limit,
            seatsUsed: usage.seats_used,
            seatsLimit: usage.seats_limit,
          }
        : null,
      paymentMethod: paymentMethod
        ? {
            id: paymentMethod.id,
            type: paymentMethod.type,
            last4: paymentMethod.last4,
            expiryMonth: paymentMethod.expiry_month,
            expiryYear: paymentMethod.expiry_year,
          }
        : null,
      invoices: (invoices || []).map((inv) => ({
        id: inv.id,
        invoiceNumber: inv.invoice_number,
        status: inv.status as InvoiceStatus,
        amount: Number(inv.amount),
        billingDate: inv.billing_date,
        downloadUrl: inv.download_url,
      })),
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
