import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher(["/admin(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});

// Public pages must stay out of this matcher: with no session cookie (e.g. Googlebot),
// Clerk answers with a handshake redirect whose response carries `x-robots-tag: noindex`.
export const config = {
  matcher: [
    "/admin/:path*",
    "/portal/:path*",
    "/sign-in/:path*",
    "/sign-up/:path*",
    "/(api|trpc)(.*)",
    "/__clerk/:path*",
  ],
};
