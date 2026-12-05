import type { NextConfig } from "next";

// Static export for Cloudflare. Security headers (CSP, HSTS, etc.) live in
// public/_headers, because `headers()` does not work with `output: "export"`.
// The redirect from "/" to a language version lives in public/index.html.
const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: {
    // No image optimization server on a static host: serve files as they are.
    unoptimized: true,
  },
};

export default nextConfig;
