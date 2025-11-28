import type { NextConfig } from "next";
import { environment } from "./config/environment";

const nextConfig: NextConfig = {
  // Environment-aware security headers
  async headers() {
    const headers = [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
        ]
      }
    ];

    // Environment-specific headers
    if (environment.security.enableCSP) {
      headers[0].headers!.push({
        key: 'Content-Security-Policy',
        value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https:; frame-ancestors 'none';"
      });
    }

    if (environment.security.enableHSTS) {
      headers[0].headers!.push({
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload'
      });
    }

    return headers;
  },

  // Environment-aware optimizations
  poweredByHeader: false,
  compress: environment.build.optimizeBundle,
  reactStrictMode: true,

  // Image optimization with environment-specific settings
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      }
    ],
    formats: environment.build.optimizeImages
      ? ['image/webp', 'image/avif']
      : ['image/webp'],
    unoptimized: !environment.build.optimizeImages,
  },

  // Experimental features based on environment
  experimental: {
    ...(environment.build.optimizeBundle && {
      optimizePackageImports: ['@tanstack/react-query', 'lucide-react'],
    }),
  },

  // Environment-specific TypeScript settings
  typescript: {
    ignoreBuildErrors: environment.name === 'development',
  },
};

export default nextConfig;
