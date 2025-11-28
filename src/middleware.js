import { NextResponse } from "next/server";

export function middleware(request) {
    const token = request.cookies.get("token")?.value; // Read token from cookies
    const { pathname } = request.nextUrl;
    const publicPaths = ["/login", "/homepage"]; // Allowed without login
    const isPublicPath = publicPaths.includes(pathname);

    // If NOT logged in and tries to access protected page → redirect to login
    if (!token && !isPublicPath) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    // If already logged in and tries to go to login → redirect to dashboard
    if (token && pathname === "/login") {
        // console.log("safsdfMiddleware: Token found, redirecting to dashboard.");
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        // "/:path*", // Apply to all routes
        "/dashboard/:path*",
    ],
};
