import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get or create subscription
    let { data: subscription } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (!subscription) {
      const { data: newSub } = await supabase
        .from('subscriptions')
        .insert({
          user_id: user.id,
          tier: 'ENTERPRISE',
          name: 'Enterprise Growth',
          price: 499,
          interval: 'mo',
          next_billing_date: '2026-10-12T00:00:00Z',
          seats_included: 50,
          api_credits: 1000000,
          storage_gb: 500,
        })
        .select()
        .single();
      subscription = newSub;
    }

    // Get or create usage metrics
    let { data: usage } = await supabase
      .from('usage_metrics')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (!usage) {
      const { data: newUsage } = await supabase
        .from('usage_metrics')
        .insert({
          user_id: user.id,
          api_calls: 820442,
          api_limit: 1000000,
          seats_used: 34,
          seats_limit: 50,
        })
        .select()
        .single();
      usage = newUsage;
    }

    // Get or create payment method
    let { data: paymentMethod } = await supabase
      .from('payment_methods')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (!paymentMethod) {
      const { data: newPm } = await supabase
        .from('payment_methods')
        .insert({
          user_id: user.id,
          type: 'card',
          last4: '4242',
          expiry_month: 12,
          expiry_year: 26,
        })
        .select()
        .single();
      paymentMethod = newPm;
    }

    // Get invoices
    const { data: invoices } = await supabase
      .from('invoices')
      .select('*')
      .order('billing_date', { ascending: false });

    return NextResponse.json({
      plan: subscription ? {
        id: subscription.id,
        tier: subscription.tier,
        name: subscription.name,
        price: subscription.price,
        interval: subscription.interval,
        nextBillingDate: subscription.next_billing_date,
        seatsIncluded: subscription.seats_included,
        apiCredits: subscription.api_credits,
        storageGB: subscription.storage_gb,
      } : null,
      usage: usage ? {
        apiCalls: usage.api_calls,
        apiLimit: usage.api_limit,
        seatsUsed: usage.seats_used,
        seatsLimit: usage.seats_limit,
      } : null,
      paymentMethod: paymentMethod ? {
        id: paymentMethod.id,
        type: paymentMethod.type,
        last4: paymentMethod.last4,
        expiryMonth: paymentMethod.expiry_month,
        expiryYear: paymentMethod.expiry_year,
      } : null,
      invoices: (invoices || []).map((inv) => ({
        id: inv.id,
        invoiceNumber: inv.invoice_number,
        status: inv.status,
        amount: inv.amount,
        billingDate: inv.billing_date,
        downloadUrl: inv.download_url,
      })),
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
