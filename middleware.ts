import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl

    const access = request.cookies.get("access_token")?.value
    const refresh = request.cookies.get("refresh_token")?.value

    const isLoggedIn = !!access && !!refresh

    const protectedRoutes = ['/dashboard', '/perfil', '/cuenta', '/admin', '/']
    const isProtected = protectedRoutes.some(route => pathname.startsWith(route))

    if (isProtected && !isLoggedIn) {
        const loginUrl = new URL('/auth/login', request.url)
        loginUrl.searchParams.set('redirect', pathname)
        return NextResponse.redirect(loginUrl)
    }

    // if (isLoggedIn) {
    //     return NextResponse.redirect('/dashboard');
    // }

    return NextResponse.next()
}

export const config = {
    matcher: [
        '/dashboard/:path*',
        '/perfil/:path*',
        '/cuenta/:path*',
        '/admin/:path*',
        '/'
    ]
}