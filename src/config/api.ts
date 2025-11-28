// API Configuration - Environment-aware
import { environment } from '../../config/environment';

export const API_CONFIG = {
  BASE_URL: environment.api.baseUrl,
  WS_URL: environment.ws.url,
  TIMEOUT: environment.api.timeout,
} as const;

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/api/v1/users/token',
  REGISTER: '/api/v1/users/',
  // Users
  USERS: '/api/v1/users',
  USER_ME: '/api/v1/users/me',
  USER_PROFILE: (id: number) => `/api/v1/users/${id}`,
  // Chamas
  CHAMAS: '/api/v1/chamas',
  CHAMA_DETAIL: (id: number) => `/api/v1/chamas/${id}`,
  CHAMA_SUMMARY: (id: number) => `/api/v1/chamas/${id}/summary`,
  CHAMA_ANALYTICS: (id: number) => `/api/v1/chamas/${id}/analytics`,
  CHAMA_MEMBERS: (id: number) => `/api/v1/chamas/${id}/members`,
  CHAMA_CONTRIBUTIONS: (id: number) => `/api/v1/chamas/${id}/contributions`,
  CHAMA_WS_UPDATES: (id: number, token: string) => `/api/v1/chamas/${id}/updates?token=${token}`,
} as const;
