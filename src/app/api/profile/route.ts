import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { isDemoActive } from '@/lib/demo';
import { demoProfile } from '@/lib/demo-data';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) return NextResponse.json(demoProfile);
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    if (error) throw error;

    const metadata = user.user_metadata || {};

    return NextResponse.json({
      fullName: profile?.full_name || '',
      email: user.email || '',
      jobTitle: profile?.job_title || '',
      bio: profile?.bio || '',
      phoneNumber: profile?.phone || '',
      timezone: profile?.timezone || 'Pacific Time (PT) - UTC-8',
      notifyWeeklyDigest: metadata.notifyWeeklyDigest !== undefined ? metadata.notifyWeeklyDigest : true,
      notifyNewProject: metadata.notifyNewProject !== undefined ? metadata.notifyNewProject : true,
      notifyBilling: metadata.notifyBilling !== undefined ? metadata.notifyBilling : true,
      notifyMentions: metadata.notifyMentions !== undefined ? metadata.notifyMentions : true,
      compactMode: metadata.compactMode !== undefined ? metadata.compactMode : false,
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) return NextResponse.json({ success: true });
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    // 1. Update profiles table
    const { error: profileError } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        full_name: body.fullName,
        job_title: body.jobTitle,
        bio: body.bio,
        phone: body.phoneNumber,
        timezone: body.timezone,
        updated_at: new Date().toISOString(),
      });

    if (profileError) throw profileError;

    // 2. Update user metadata for notifications/preferences
    const { error: metadataError } = await supabase.auth.updateUser({
      data: {
        notifyWeeklyDigest: body.notifyWeeklyDigest,
        notifyNewProject: body.notifyNewProject,
        notifyBilling: body.notifyBilling,
        notifyMentions: body.notifyMentions,
        compactMode: body.compactMode,
      }
    });
    if (metadataError) throw metadataError;

    // 3. Handle password change if specified
    if (body.newPassword && body.currentPassword) {
      // Reauthenticate user
      const { error: reauthError } = await supabase.auth.signInWithPassword({
        email: user.email!,
        password: body.currentPassword,
      });
      if (reauthError) {
        return NextResponse.json({ error: 'Incorrect current password' }, { status: 400 });
      }

      // Update password
      const { error: passwordError } = await supabase.auth.updateUser({
        password: body.newPassword,
      });
      if (passwordError) throw passwordError;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
