import { NextRequest, NextResponse } from 'next/server';
import { getLoginSession } from '@/libs/auth/session';

// 1. Specify protected and public routes using regex
const protectedRoutePatterns = [/^\/dashboard$/, /^\/facescan$/, /^\/photographer(?:\/(?!signin).*)$/];
const publicRoutePatterns = [/^\/auth(?:\/.*)?$/, /^\/$/, /^\/photographer\/signin$/];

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

  console.log('protected', isProtectedRoute);
  console.log('public', isPublicRoute);

  // 3. Decrypt the session from the cookie
  const cookies = await getLoginSession();

  // 4. Redirect to /login if the user is not authenticated
  if (isProtectedRoute && !cookies?.session) {
    return NextResponse.redirect(new URL('/', req.nextUrl));
  }

  // 5. Handle authenticated users
  // if (cookies?.session) {
  //   const { type } = cookies;

  //   if (isPublicRoute) {
  //     if (type.type === 'user') {
  //       if (type.isSelfie) {
  //         return NextResponse.redirect(new URL('/dashboard', req.nextUrl));
  //       }
  //       return NextResponse.redirect(new URL('/facescan', req.nextUrl));
  //     }

  //     if (type.type === 'photographer') {
  //       return NextResponse.redirect(new URL('/photographer/dashboard', req.nextUrl));
  //     }
  //   }

  //   if (isProtectedRoute) {
  //     if (type.type === 'user') {
  //       if (type.isSelfie && path === '/facescan') {
  //         return NextResponse.redirect(new URL('/dashboard', req.nextUrl));
  //       }
  //       return NextResponse.next();
  //     }

  //     if (type.type === 'photographer') {
  //       return NextResponse.redirect(new URL('/photographer/dashboard', req.nextUrl));
  //     }
  //   }
  // }

  return NextResponse.next();
}
