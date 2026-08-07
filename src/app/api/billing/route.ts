import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get or create the user's subscription
    let { data: subscription } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (!subscription) {
      const nextBillingDate = new Date();
      nextBillingDate.setMonth(nextBillingDate.getMonth() + 1);
      const { data: newSub, error: subError } = await supabase
        .from('subscriptions')
        .insert({
          user_id: user.id,
          tier: 'ENTERPRISE',
          name: 'Enterprise Growth',
          price: 499,
          interval: 'mo',
          next_billing_date: nextBillingDate.toISOString(),
          seats_included: 50,
          api_credits: 1000000,
          storage_gb: 500,
        })
        .select()
        .single();
      if (subError) throw subError;
      subscription = newSub;
    }

    // Get or create usage metrics
    let { data: usage } = await supabase
      .from('usage_metrics')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (!usage) {
      const { data: newUsage, error: usageError } = await supabase
        .from('usage_metrics')
        .insert({
          user_id: user.id,
          api_calls: 0,
          api_limit: subscription?.api_credits || 1000,
          seats_used: 0,
          seats_limit: subscription?.seats_included || 1,
        })
        .select()
        .single();
      if (usageError) throw usageError;
      usage = newUsage;
    }

    // Get or create payment method
    let { data: paymentMethod } = await supabase
      .from('payment_methods')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (!paymentMethod) {
      const { data: newPm, error: pmError } = await supabase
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
      if (pmError) throw pmError;
      paymentMethod = newPm;
    }

    // Get invoices for the logged-in user only
    const { data: invoices, error: invoicesError } = await supabase
      .from('invoices')
      .select('*')
      .eq('user_id', user.id)
      .order('billing_date', { ascending: false });
    if (invoicesError) throw invoicesError;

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
