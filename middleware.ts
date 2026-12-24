import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // We no longer perform IP-based detection or auto-redirects.
    // Routing is strictly controlled by the requested URL path (/en-sa, /ar-sa).
    return NextResponse.next();
}

export const config = {
    matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)',
};
