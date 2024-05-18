import { NextRequest, NextResponse } from 'next/server';
import { deleteLoginSession, getLoginSession } from './_lib/auth/session';
import fetchUserData from './_lib/services/user';

// 1. Specify protected and public routes using regex
const protectedRoutePatterns = [/^\/dashboard$/, /^\/facescan$/];
const publicRoutePatterns = [/^\/auth(?:\/.*)?$/, /^\/$/];

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)'
  ]
};
const isRouteMatch = (patterns: RegExp[], path: string) => {
  return patterns.some(pattern => pattern.test(path));
};

export default async function middleware(req: NextRequest) {
  // 2. Check if the current route is protected or public
  const path = req.nextUrl.pathname;
  const isProtectedRoute = isRouteMatch(protectedRoutePatterns, path);
  const isPublicRoute = isRouteMatch(publicRoutePatterns, path);

  // 3. Decrypt the session from the cookie
  const cookies = await getLoginSession();

  // 4. Redirect to /login if the user is not authenticated
  if (isProtectedRoute && !cookies?.session) {
    return NextResponse.redirect(new URL('/', req.nextUrl));
  }

  // 5. Redirect to /facescan if the user is authenticated
  if (isPublicRoute && cookies?.session) {
    const { user } = cookies;

    if (user.roles) {
      return NextResponse.redirect(new URL('/photographer', req.nextUrl));
    }

    if (user.is_selfie_uploaded) {
      return NextResponse.redirect(new URL('/dashboard', req.nextUrl));
    }

    return NextResponse.redirect(new URL('/facescan', req.nextUrl));
  }

  return NextResponse.next();
}
