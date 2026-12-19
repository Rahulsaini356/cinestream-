import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default function proxy(request: NextRequest) {
  const userAgent = request.headers.get("user-agent")?.toLowerCase() || "";

  // 1. Targeted early interception for meta-externalagent (including meta-externalagent/1.1)
  // Does NOT block facebookexternalhit, Googlebot, Bingbot, or normal users
  if (userAgent.includes("meta-externalagent")) {
    return new NextResponse("Access forbidden for this crawler.", {
      status: 403,
      headers: {
        "Content-Type": "text/plain",
        "Cache-Control": "no-store",
      },
    });
  }

  const allCookies = request.cookies.getAll();

  // 2. Detect if there are split session cookies (indicates legacy base64 bloat)
  const hasSplitCookie = allCookies.some(cookie => 
    cookie.name.includes("session-token.1") || 
    cookie.name.includes("session-token.2")
  );

  if (hasSplitCookie) {
    console.warn("Legacy bloated session cookie detected. Purging and redirecting to login.");
    const response = NextResponse.redirect(new URL("/login", request.url));
    
    // Delete all session token cookies from the browser
    allCookies.forEach(cookie => {
      if (cookie.name.includes("session-token")) {
        response.cookies.delete(cookie.name);
      }
    });
    
    return response;
  }

  // 3. Fast auth guard for protected pages (/profile and /watchlist)
  const pathname = request.nextUrl.pathname;
  if (pathname.startsWith("/profile") || pathname.startsWith("/watchlist")) {
    // Check both standard secure and non-secure NextAuth session cookies
    const hasSessionCookie = allCookies.some(
      cookie => cookie.name.includes("session-token") && Boolean(cookie.value)
    );

    if (!hasSessionCookie) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  // Only run on protected user routes so public/ISR/CDN pages never pay middleware compute.
  // Block unwanted bots (like meta-externalagent) at Cloudflare WAF / DNS level instead.
  matcher: ["/profile/:path*", "/watchlist/:path*"],
};
