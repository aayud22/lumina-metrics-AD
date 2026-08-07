import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    if (error) throw error;

    return NextResponse.json({
      fullName: profile?.full_name || '',
      email: user.email || '',
      jobTitle: profile?.job_title || '',
      bio: profile?.bio || '',
      phoneNumber: profile?.phone || '',
      timezone: profile?.timezone || 'Pacific Time (PT) - UTC-8',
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
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    const { error } = await supabase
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

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
