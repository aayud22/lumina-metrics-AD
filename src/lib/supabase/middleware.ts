import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { ROUTES } from '@/constants/routes';

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isLogoutPage = request.nextUrl.pathname.startsWith(ROUTES.auth.logout);

  const isAuthPage =
    request.nextUrl.pathname.startsWith(ROUTES.auth.login) ||
    request.nextUrl.pathname.startsWith(ROUTES.auth.signup) ||
    request.nextUrl.pathname.startsWith(ROUTES.auth.forgotPassword) ||
    request.nextUrl.pathname.startsWith(ROUTES.auth.resetPassword) ||
    request.nextUrl.pathname.startsWith(ROUTES.auth.verifyOtp) ||
    (request.nextUrl.pathname.startsWith('/auth') && !isLogoutPage);

  if (!user && !isAuthPage && !isLogoutPage) {
    const url = request.nextUrl.clone();
    url.pathname = ROUTES.auth.login;
    return NextResponse.redirect(url);
  }

  if (user && isAuthPage) {
    const url = request.nextUrl.clone();
    url.pathname = ROUTES.dashboard.base;
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
