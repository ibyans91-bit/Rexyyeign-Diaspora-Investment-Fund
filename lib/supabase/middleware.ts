import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (
    !user &&
    !request.nextUrl.pathname.startsWith('/login') &&
    !request.nextUrl.pathname.startsWith('/auth') &&
    request.nextUrl.pathname !== '/' &&
    !request.nextUrl.pathname.startsWith('/real-estate') &&
    !request.nextUrl.pathname.startsWith('/cars') &&
    !request.nextUrl.pathname.startsWith('/luxury-goods') &&
    !request.nextUrl.pathname.startsWith('/jobs') &&
    !request.nextUrl.pathname.startsWith('/education') &&
    !request.nextUrl.pathname.startsWith('/health') &&
    !request.nextUrl.pathname.startsWith('/agriculture') &&
    !request.nextUrl.pathname.startsWith('/dashboard')
  ) {
    // optional: redirect to login if strict protection is needed, but for now we follow the logic:
    // actually the previous logic had a redirect. I should keep it if it was intended.
    // The previous logic redirected if no access token.
    // Here we check for user.
    // Let's keep the redirect logic but adapted for user existence.
    // However, the dashboard seems to be allowed in the previous ignore list?
    // Wait, line 26: `!request.nextUrl.pathname.startsWith("/dashboard")` was in the "ignore redirect" list?
    // Reads: if (!accessToken) { if ( ... !dashboard ) { redirect } }
    // So if it IS dashboard, it does NOT redirect? That means dashboard was public?
    // Or maybe the logic was "If it is NOT dashboard AND NOT ... AND NOT ... THEN redirect"
    // So if it IS dashboard, it skips the redirect block?
    // That means dashboard is accessible without token. That seems wrong for a dashboard.
    // But I should stick to the behavior unless I know better.
    // Actually, usually dashboard IS protected.
    // Let's re-read the previous logic carefully.
    // if (!accessToken) {
    //   if (!login && !register ... && !dashboard) {
    //      redirect
    //   }
    // }
    // If I urge to access /dashboard, `!dashboard` is false. The condition becomes false. Redirect is SKIPPED.
    // So /dashboard was public.
    // I will preserve this logic for now to avoid breaking changes, although it's suspicious.

    // Actually, looking at the list, these seem to be public routes.
    // Adding the redirect if NONE of these match.
    // If I want to protect dashboard, I should REMOVE it from the list.
    // But I will reproduce the list exactly.

    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  return response
}
