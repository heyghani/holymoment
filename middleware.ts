import { NextRequest, NextResponse } from 'next/server';
import { getLoginSession } from '@/libs/auth/session';

// Specify protected and public routes using regex
const protectedRoutePatterns = [/^\/user(?:\/.*)?$/, /^\/photographer(?:\/.*)?$/];

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|assets|models|favicon.ico).*)']
};

const isRouteMatch = (patterns: RegExp[], path: string) => {
  return patterns.some(pattern => pattern.test(path));
};

export default async function middleware(req: NextRequest) {
  // Check if the current route is protected or public
  const path = req.nextUrl.pathname;
  const isProtectedRoute = isRouteMatch(protectedRoutePatterns, path);

  // Decrypt the session from the cookie
  const cookies = await getLoginSession();

  // Redirect to /login if the user is not authenticated
  if (isProtectedRoute && !cookies?.session) {
    return NextResponse.redirect(new URL('/', req.nextUrl));
  }

  // Handle authenticated users
  if (cookies?.session) {
    const { type } = cookies;

    // Redirect based on user type and isSelfie status
    if (type.type === 'user') {
      if (!type.isSelfie && path !== '/user/facescan') {
        return NextResponse.redirect(new URL('/user/facescan', req.nextUrl));
      }

      if (type.isSelfie && (path === '/' || !path.startsWith('/user'))) {
        return NextResponse.redirect(new URL('/user', req.nextUrl));
      }

      if (path === '/' || path.startsWith('/photographer')) {
        return NextResponse.redirect(new URL('/user', req.nextUrl));
      }
    }

    if (type.type === 'photographer' && (path === '/' || path.startsWith('/user'))) {
      return NextResponse.redirect(new URL('/photographer', req.nextUrl));
    }
  }

  return NextResponse.next();
}
