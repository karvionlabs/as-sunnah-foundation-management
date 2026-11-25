import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_COOKIE_NAME, verifyAdminToken } from "@/lib/admin-token";
import { TRAINEE_COOKIE_NAME, verifyTraineeToken } from "@/lib/trainee-token";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  // 1. Enforce Cryptographically-Signed Role-Based Access Control (RBAC) on Admin Routes
  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    const adminCookie = request.cookies.get(ADMIN_COOKIE_NAME)?.value;

    // Cryptographically verify HMAC-SHA256 signature, admin role, and expiration
    const isValidAdmin = adminCookie ? await verifyAdminToken(adminCookie) : false;

    if (!isValidAdmin) {
      if (pathname.startsWith("/api/admin")) {
        return NextResponse.json(
          {
            success: false,
            error: "অননুমোদিত প্রবেশাধিকার। বৈধ অ্যাডমিন সেশন আবশ্যক (401 Unauthorized)।",
          },
          { status: 401 }
        );
      }
      // If unauthorized browser navigation, redirect to login with notification
      const loginUrl = new URL("/portal/auth?error=admin_required", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 2. Enforce Server-Side Session Verification on Trainee Portal Routes (/portal/* and /api/trainee/*, /api/portal/*)
  const isPortalPageRoute =
    pathname === "/portal" ||
    (pathname.startsWith("/portal/") && !pathname.startsWith("/portal/auth"));

  const isPortalApiRoute =
    pathname.startsWith("/api/trainee") || pathname.startsWith("/api/portal");

  if (isPortalPageRoute || isPortalApiRoute) {
    const traineeCookie = request.cookies.get(TRAINEE_COOKIE_NAME)?.value;
    const isValidTrainee = traineeCookie ? await verifyTraineeToken(traineeCookie) : false;

    if (!isValidTrainee) {
      if (isPortalApiRoute) {
        return NextResponse.json(
          {
            success: false,
            error: "অননুমোদিত প্রবেশাধিকার। বৈধ প্রশিক্ষণার্থী সেশন আবশ্যক (401 Unauthorized)।",
          },
          { status: 401 }
        );
      }
      const loginUrl = new URL("/portal/auth?error=login_required", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 3. Strict HTTP Security Headers
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(self), microphone=(), geolocation=(), browsing-topics=()"
  );

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images/ (public images)
     */
    "/((?!_next/static|_next/image|favicon.ico|images/).*)",
  ],
};
