import { NextRequest, NextResponse } from "next/server";

/**
 * Handles T02 permanent 301 redirects and 410 Gone responses for retired utility URLs.
 */
export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";

  if (pathname === "/pricing" || pathname === "/landing-contact") {
    const forwardedHost =
      request.headers.get("x-forwarded-host") || request.headers.get("host");
    const forwardedProto =
      request.headers.get("x-forwarded-proto") ||
      request.nextUrl.protocol.replace(":", "") ||
      "https";

    const targetUrl = forwardedHost
      ? new URL("/contact", `${forwardedProto}://${forwardedHost}`)
      : new URL("/contact", request.url);

    return NextResponse.redirect(targetUrl, 301);
  }

  if (pathname === "/q" || pathname.startsWith("/q/")) {
    return new NextResponse("410 Gone: This resource has been permanently removed.", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex",
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/pricing",
    "/pricing/:path*",
    "/landing-contact",
    "/landing-contact/:path*",
    "/q",
    "/q/:path*",
  ],
};
