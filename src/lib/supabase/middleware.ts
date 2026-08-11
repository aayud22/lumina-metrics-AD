import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { ROUTES } from '@/constants/routes';
import { DEMO_COOKIE_NAME, isDemoRequest } from '@/lib/demo';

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

  const pathname = request.nextUrl.pathname;
  const isLogoutPage = pathname.startsWith(ROUTES.auth.logout);

  const isAuthPage =
    pathname.startsWith(ROUTES.auth.login) ||
    pathname.startsWith(ROUTES.auth.signup) ||
    pathname.startsWith(ROUTES.auth.forgotPassword) ||
    pathname.startsWith(ROUTES.auth.resetPassword) ||
    pathname.startsWith(ROUTES.auth.verifyOtp) ||
    (pathname.startsWith('/auth') && !isLogoutPage);

  // Demo Mode can also be entered via a deep link (`/dashboard?demo=true`),
  // which we persist into the cookie before serving the page.
  const viaQueryParam = request.nextUrl.searchParams.get('demo') === 'true';
  const demoRequest = isDemoRequest(request) || viaQueryParam;

  // 1. A signed-in user always takes precedence over Demo Mode. Clear the demo
  //    cookie so real (empty) data is never swapped for the sample dataset.
  if (user) {
    if (isDemoRequest(request)) {
      supabaseResponse.cookies.set(DEMO_COOKIE_NAME, '', {
        path: '/',
        maxAge: 0,
      });
    }

    if (isAuthPage) {
      const url = request.nextUrl.clone();
      url.pathname = ROUTES.dashboard.base;
      return NextResponse.redirect(url);
    }

    return supabaseResponse;
  }

  // 2. Unauthenticated visitor in Demo Mode.
  if (demoRequest) {
    if (viaQueryParam && !isDemoRequest(request)) {
      supabaseResponse.cookies.set(DEMO_COOKIE_NAME, 'true', {
        path: '/',
        maxAge: 60 * 60,
      });
    }

    if (pathname === ROUTES.home) {
      const url = request.nextUrl.clone();
      url.pathname = ROUTES.dashboard.base;
      url.searchParams.delete('demo');
      return NextResponse.redirect(url);
    }

    // The demo surface: the dashboard app plus its data API routes.
    if (
      pathname.startsWith(ROUTES.dashboard.base) ||
      pathname.startsWith('/api')
    ) {
      return supabaseResponse;
    }

    // Auth pages remain reachable so visitors can sign up / log in.
    if (isAuthPage || isLogoutPage) {
      return supabaseResponse;
    }

    const url = request.nextUrl.clone();
    url.pathname = ROUTES.auth.login;
    return NextResponse.redirect(url);
  }

  // 3. Unauthenticated visitor, no Demo Mode.
  if (!isAuthPage && !isLogoutPage) {
    const url = request.nextUrl.clone();
    url.pathname = ROUTES.auth.login;
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
