import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  // Only allow sign-in and sign-up routes to be accessed without authentication
  publicRoutes: ["/sign-in", "/sign-up"],
  
  afterAuth(auth, req) {
    // Handle users who aren't authenticated
    if (!auth.userId && !auth.isPublicRoute) {
      const signInUrl = new URL('/sign-in', req.url);
      signInUrl.searchParams.set('redirect_url', req.url);
      return Response.redirect(signInUrl);
    }

    // Allow authenticated users to access any route
    return null;
  },
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
}; 