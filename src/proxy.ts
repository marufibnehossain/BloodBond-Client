import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/auth";
import { connectMongoDB } from "./lib/mongodb";
import { canAccessRoute, hasValidAccountPermissions, isAuthRoute, isPrivateRoute } from "./lib/route-permissions";
import { getSafeRedirect } from "./lib/redirect";

export async function proxy(request: NextRequest) {
    const { pathname, search, searchParams } = request.nextUrl;
    const authRoute = isAuthRoute(pathname);
    const privateRoute = isPrivateRoute(pathname);

    if (!authRoute && !privateRoute) return NextResponse.next();

    try {
        await connectMongoDB();
        const session = await auth.api.getSession({
            headers: request.headers,
            query: { disableCookieCache: true }
        });

        if (!session?.user) {
            if (authRoute) return NextResponse.next();

            const signInUrl = new URL("/sign-in", request.url);
            signInUrl.searchParams.set("redirect", `${pathname}${search}`);
            return NextResponse.redirect(signInUrl);
        }

        const { role, status } = session.user;

        if (!hasValidAccountPermissions(role, status)) {
            return NextResponse.redirect(new URL("/access-denied", request.url));
        }
        if (authRoute) {
            const destination = getSafeRedirect(searchParams.get("redirect"));
            return NextResponse.redirect(new URL(destination, request.url));
        }
        if (!canAccessRoute(pathname, role, status)) {
            return NextResponse.redirect(new URL("/access-denied", request.url));
        }

        return NextResponse.next();
    } catch (error) {
        console.error("Proxy session verification failed:", error instanceof Error ? error.name : "Unknown error");
        return new NextResponse("Authentication service is temporarily unavailable. Please try again.", { status: 503 });
    }
}

export const config = {
    matcher: ["/sign-in", "/sign-up", "/dashboard/:path*", "/funding/:path*", "/donation-requests/:path*"]
};