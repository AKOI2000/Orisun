import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, isValidSessionToken } from '@/lib/auth';

// Next 16 renamed Middleware to Proxy. Proxy always runs on the Node.js
// runtime (which lib/auth.js needs for 'crypto'); setting `runtime` here
// is not allowed and throws.
//
// This only redirects page visits - it is NOT the security boundary.
// Server Actions and /api routes check the session themselves via
// lib/require-admin.js.
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const loggedIn = isValidSessionToken(token);

  // No session, trying to reach the dashboard - send them to log in.
  if (!loggedIn && pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Already logged in, visiting the login page - no need to see it again.
  if (loggedIn && pathname === '/login') {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/login'],
};
