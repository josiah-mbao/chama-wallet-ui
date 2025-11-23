// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  WS_URL: process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000',
  TIMEOUT: 10000,
} as const;

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/users/token',
  REGISTER: '/users/',
  // Users
  USERS: '/users',
  USER_PROFILE: (id: number) => `/users/${id}`,
  // Chamas
  CHAMAS: '/chamas',
  CHAMA_DETAIL: (id: number) => `/chamas/${id}`,
  CHAMA_SUMMARY: (id: number) => `/chamas/${id}/summary`,
  CHAMA_ANALYTICS: (id: number) => `/chamas/${id}/analytics`,
  CHAMA_MEMBERS: (id: number) => `/chamas/${id}/members`,
  CHAMA_CONTRIBUTIONS: (id: number) => `/chamas/${id}/contributions`,
  CHAMA_WS_UPDATES: (id: number, token: string) => `/chamas/${id}/updates?token=${token}`,
} as const;
