// =============================================================================
// ChainProof — Axios API Client
// Configured with JWT interceptors, refresh token rotation, and error handling
// =============================================================================

import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

/**
 * Create a configured Axios instance with JWT auth interceptors
 */
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── Request Interceptor: Attach JWT token ───────────────────────────────────

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Retrieve token from memory (set by auth store)
    const token = typeof window !== 'undefined' ? sessionStorage.getItem('chainproof_access_token') : null;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor: Handle 401 and refresh tokens ─────────────────────

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value: unknown) => void;
  reject: (reason: unknown) => void;
}> = [];

function processQueue(error: unknown, token: string | null = null): void {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });
  failedQueue = [];
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // If 401 and not already retrying, attempt token refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Queue this request until refresh completes
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${token}`;
          }
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = typeof window !== 'undefined'
          ? localStorage.getItem('chainproof_refresh_token')
          : null;

        if (!refreshToken) {
          throw new Error('No refresh token available');
        }

        const { data } = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refreshToken,
        });

        const newAccessToken = data.data.accessToken;
        const newRefreshToken = data.data.refreshToken;

        // Store new tokens
        sessionStorage.setItem('chainproof_access_token', newAccessToken);
        localStorage.setItem('chainproof_refresh_token', newRefreshToken);

        processQueue(null, newAccessToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        }
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);

        // Clear tokens and redirect to login
        if (typeof window !== 'undefined') {
          sessionStorage.removeItem('chainproof_access_token');
          localStorage.removeItem('chainproof_refresh_token');
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;

// ─── Convenience helpers ─────────────────────────────────────────────────────

/**
 * Set the access token (called by auth store on login)
 */
export function setAccessToken(token: string): void {
  sessionStorage.setItem('chainproof_access_token', token);
}

/**
 * Set the refresh token (called by auth store on login)
 */
export function setRefreshToken(token: string): void {
  localStorage.setItem('chainproof_refresh_token', token);
}

/**
 * Clear all auth tokens (called on logout)
 */
export function clearTokens(): void {
  sessionStorage.removeItem('chainproof_access_token');
  localStorage.removeItem('chainproof_refresh_token');
}
