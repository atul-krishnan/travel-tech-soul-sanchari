import type { NextConfig } from "next";

// A pragmatic Content Security Policy for a static, no-auth content site.
// `unsafe-inline` is required for Next.js' inline hydration scripts and styles
// (a nonce-based policy would force every page to render dynamically). The
// remaining directives still meaningfully reduce the attack surface:
// clickjacking (frame-ancestors), plugin/object injection, base-tag hijacking,
// and arbitrary image/connect/frame origins.
const isDev = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  // React's development mode uses eval() for debugging features, so `unsafe-eval`
  // is required locally. Vercel Analytics/Speed Insights load a debug script
  // from va.vercel-scripts.com in dev; in production they are served
  // same-origin from /_vercel/, so neither needs a production allowance.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "frame-src https://www.google.com https://maps.google.com",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: process.cwd(),
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
