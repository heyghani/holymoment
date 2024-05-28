import { NextRequest, NextResponse } from 'next/server';
import { getLoginSession } from '@/libs/auth/session';

// Specify protected and public routes using regex
const protectedRoutePatterns = [/^\/dashboard$/, /^\/facescan$/, /^\/photographer(?:\/(?!signin).*)$/];
const publicRoutePatterns = [/^\/auth(?:\/.*)?$/, /^\/$/, /^\/photographer\/signin$/];

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
};

const isRouteMatch = (patterns: RegExp[], path: string) => {
  return patterns.some(pattern => pattern.test(path));
};

export default async function middleware(req: NextRequest) {
  // Check if the current route is protected or public
  const path = req.nextUrl.pathname;
  const isProtectedRoute = isRouteMatch(protectedRoutePatterns, path);
  const isPublicRoute = isRouteMatch(publicRoutePatterns, path);

  // Decrypt the session from the cookie
  const cookies = await getLoginSession();

  // Redirect to /login if the user is not authenticated
  if (isProtectedRoute && !cookies?.session) {
    return NextResponse.redirect(new URL('/', req.nextUrl));
  }

  // Handle authenticated users
  if (cookies?.session) {
    const { type } = cookies;

    // Redirect authenticated users based on their type and route
    if (isPublicRoute) {
      if (type.type === 'user') {
        if (path === '/') {
          return NextResponse.redirect(new URL('/dashboard', req.nextUrl));
        }
      } else if (type.type === 'photographer') {
        if (path === '/') {
          return NextResponse.redirect(new URL('/photographer/dashboard', req.nextUrl));
        }
      }
    }

    if (isProtectedRoute) {
      if (type.type === 'user') {
        if (path.startsWith('/photographer')) {
          return NextResponse.redirect(new URL('/dashboard', req.nextUrl));
        }
        return NextResponse.next();
      } else if (type.type === 'photographer') {
        if (path === '/facescan' || path === '/dashboard') {
          return NextResponse.redirect(new URL('/photographer/dashboard', req.nextUrl));
        }
        return NextResponse.next();
      }
    }
  }

  return NextResponse.next();
}
