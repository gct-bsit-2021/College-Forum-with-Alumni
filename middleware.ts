import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_PATHS = [
  '/',
  '/about',
  '/guidelines',
  '/login',
  '/sign-up',
];

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // Skip static files and Next internals
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/static') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.match(/\.[^/]+$/) // e.g., .js, .css, .png
  ) {
    return NextResponse.next();
  }

  // Allow public paths through
  if (PUBLIC_PATHS.includes(pathname)) {
    return NextResponse.next();
  }

  // Redirect to login with full path + search query
  const loginUrl = new URL('/login', req.url);
  loginUrl.searchParams.set('redirect', `${pathname}${search}`);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/((?!_next/|api/|static/|favicon.ico|.*\\.).*)'],
};
