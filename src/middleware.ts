import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Only hard-gate the account dashboard.
// /paths/[slug]/learn access is handled in the page itself —
// free paths are open to all, paid paths redirect to sign-in.
const isProtected = createRouteMatcher(["/account(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtected(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: ["/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)","/(api|trpc)(.*)"],
};
