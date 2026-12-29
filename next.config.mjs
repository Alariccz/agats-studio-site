import { IMAGE_HOSTS, IMAGE_WIDTHS } from "./src/lib/image-config.mjs";

/** @type {import('next').NextConfig} */
const r2PublicHost = (() => {
  try {
    return process.env.R2_PUBLIC_URL
      ? new URL(process.env.R2_PUBLIC_URL).hostname
      : null;
  } catch {
    return null;
  }
})();

const r2CspOrigin = r2PublicHost ? ` https://${r2PublicHost}` : "";

const cspReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://images.unsplash.com https://*.public.blob.vercel-storage.com https://*.r2.dev${r2CspOrigin}`,
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src 'self' https:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy-Report-Only", value: cspReportOnly },
];

const nextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  experimental: {
    staticGenerationMaxConcurrency: 2,
    staticGenerationRetryCount: 3,
  },
  // SiteImage runs in the browser and needs to know this host too.
  env: { NEXT_PUBLIC_R2_HOST: r2PublicHost ?? "" },
  images: {
    deviceSizes: IMAGE_WIDTHS,
    imageSizes: [],
    qualities: [75],
    minimumCacheTTL: 60 * 60 * 24 * 31,
    remotePatterns: [...IMAGE_HOSTS, ...(r2PublicHost ? [r2PublicHost] : [])].map(
      (hostname) => ({ protocol: "https", hostname })
    ),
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
