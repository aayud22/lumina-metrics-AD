import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { ROUTES } from '@/constants/routes';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const token_hash = searchParams.get('token_hash');
  const type = searchParams.get('type') as 'signup' | 'recovery' | null;
  const next = searchParams.get('next') ?? ROUTES.dashboard.base;

  if (token_hash && type) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({
      token_hash,
      type,
    });

    if (!error) {
      if (type === 'signup') {
        return NextResponse.redirect(`${origin}${ROUTES.login}?verified=true`);
      }
      if (type === 'recovery') {
        return NextResponse.redirect(`${origin}${ROUTES.resetPassword}`);
      }
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}${ROUTES.login}?error=auth_confirm_error`);
}
