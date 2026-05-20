import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
    const token = await getToken({ req: request });
    const url = request.nextUrl;

    const isAuthPage =
        url.pathname.startsWith("/sign-in") ||
        url.pathname.startsWith("/sign-up") ||
        url.pathname.startsWith("/verify");

    // Logged-in users shouldn't access auth pages or root
    if (token && (isAuthPage || url.pathname === "/")) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    // Unauthenticated users shouldn't access protected routes
    if (!token && !isAuthPage) {
        return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    return NextResponse.next(); // Let the request through
}

export const config = {
    matcher: [
        "/sign-in",
        "/sign-up",
        "/",
        "/dashboard/:path*",
        "/verify/:path*",
    ],
};