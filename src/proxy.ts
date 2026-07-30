import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const secretKey = process.env.JWT_SECRET || 'super-secret-key-for-tech-khoj-123';
const key = new TextEncoder().encode(secretKey);

export async function middleware(request: NextRequest) {
  const session = request.cookies.get('admin_session')?.value;
  let isValid = false;

  if (session) {
    try {
      await jwtVerify(session, key, { algorithms: ['HS256'] });
      isValid = true;
    } catch (e) {
      isValid = false;
    }
  }

  // Protect all /admin routes
  if (request.nextUrl.pathname.startsWith('/admin')) {
    if (!isValid) {
      // Redirect to login if no session is found or invalid
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Redirect /login to /admin if already logged in
  if (request.nextUrl.pathname === '/login' && session) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/login'],
};
