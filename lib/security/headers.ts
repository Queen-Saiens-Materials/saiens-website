export const securityHeaders = [
  {
    source: "/:path*",
    has: [{ type: "host" as const, value: "saiens.tw" }],
    headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
    ],
  },
  ...["/admin/:path*", "/api/:path*"].map((source) => ({
    source,
    has: [{ type: "host" as const, value: "saiens.tw" }],
    headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
  })),
];
