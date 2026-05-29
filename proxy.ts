// middleware.ts
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { supabase } from './utils/supabase'

export async function proxy(request: NextRequest) {

    const { pathname } = request.nextUrl;

    let cookie = request.cookies.get('access_token');

    const isAuthenticated = cookie ? true : false;

    if (pathname === '/auth/login' && isAuthenticated) {
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    const protectedRoutes = ['/dashboard']
    const authRoutes = ['/auth/login', '/auth/signup']

    const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))

    if (!cookie && isProtectedRoute) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}