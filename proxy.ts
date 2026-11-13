import { NextResponse } from "next/server";

export function proxy() {
  const isDev = process.env.NODE_ENV === "development";
  // Next.js inlines the page payload. A per-request nonce would force the
  // homepage off the static cache, so scripts from this origin are allowed
  // instead. External script hosts stay blocked.
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");

  const response = NextResponse.next();
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-Frame-Options", "DENY");
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|.*\\.(?:webp|png|jpg|jpeg|svg|ico|txt|xml)$).*)",
  ],
};
