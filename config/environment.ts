export const APP_ENV = process.env.NEXT_PUBLIC_APP_ENV || 'development';

export const IS_DEVELOPMENT = APP_ENV === 'development';
export const IS_STAGING = APP_ENV === 'staging';
export const IS_PRODUCTION = APP_ENV === 'production';

export const environment = {
  name: APP_ENV,

  // API Configuration
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
    timeout: IS_DEVELOPMENT ? 30000 : 10000,
  },

  // WebSocket Configuration
  ws: {
    url: process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000',
    enabled: !IS_DEVELOPMENT,
  },

  // Security Configuration
  security: {
    enableCSP: IS_PRODUCTION || IS_STAGING,
    enableHSTS: IS_PRODUCTION,
    enableSentry: IS_PRODUCTION || IS_STAGING,
  },

  // Feature Flags
  features: {
    analytics: IS_PRODUCTION,
    errorReporting: IS_PRODUCTION || IS_STAGING,
    pwa: IS_PRODUCTION || IS_STAGING,
    debugLogs: IS_DEVELOPMENT,
  },

  // External Services
  external: {
    sentry: {
      dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
      environment: APP_ENV,
    },
    analytics: {
      gaId: process.env.NEXT_PUBLIC_GA_ID,
    },
  },

  // Build Optimization
  build: {
    optimizeBundle: IS_PRODUCTION,
    sourceMaps: IS_DEVELOPMENT,
    optimizeImages: IS_PRODUCTION,
  },
} as const;

// Type exports for TypeScript
export type Environment = typeof environment;
export type AppEnvironment = 'development' | 'staging' | 'production';
