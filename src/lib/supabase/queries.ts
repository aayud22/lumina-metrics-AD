import { createClient } from '@/lib/supabase/server';

export async function getProjects() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getProjectAssignees(projectId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('project_assignees')
    .select('*')
    .eq('project_id', projectId);
  if (error) throw error;
  return data;
}

export async function getTeamMembers(ownerId?: string) {
  const supabase = await createClient();
  let query = supabase.from('team_members').select('*');
  if (ownerId) query = query.eq('owner_id', ownerId);
  const { data, error } = await query.order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getTeamActivity(ownerId?: string) {
  const supabase = await createClient();
  let query = supabase.from('team_activity').select('*');
  if (ownerId) query = query.eq('owner_id', ownerId);
  const { data, error } = await query.order('timestamp', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getSubscription(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .single();
  if (error) throw error;
  return data;
}

export async function getUsageMetrics(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('usage_metrics')
    .select('*')
    .eq('user_id', userId)
    .single();
  if (error) throw error;
  return data;
}

export async function getPaymentMethod(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('payment_methods')
    .select('*')
    .eq('user_id', userId)
    .single();
  if (error) throw error;
  return data;
}

export async function getInvoices(userId?: string) {
  const supabase = await createClient();
  let query = supabase.from('invoices').select('*');
  if (userId) query = query.eq('user_id', userId);
  const { data, error } = await query.order('billing_date', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getNotifications(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getProfile(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  if (error) throw error;
  return data;
}

export async function getAnalyticsEvents() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('analytics_events')
    .select('*')
    .order('recorded_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getApiKeys(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('api_keys')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}
