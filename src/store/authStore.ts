// =============================================================================
// ChainProof - Auth Store (Zustand)
// Manages user authentication state, JWT tokens, and wallet connection
// =============================================================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api, { clearTokens, getApiErrorMessage, setAccessToken, setRefreshToken } from '@/lib/api';
import type { LoginRequest, RegisterRequest, User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  connectWallet: (walletAddress: string, signature: string) => Promise<void>;
  clearError: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials: LoginRequest) => {
        set({ isLoading: true, error: null });

        try {
          const { data } = await api.post('/auth/login', credentials);
          const { user, accessToken, refreshToken } = data.data;

          setAccessToken(accessToken);

          if (refreshToken) {
            setRefreshToken(refreshToken);
          }

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          const message = getApiErrorMessage(
            error,
            'Login failed. Please check your credentials and try again.'
          );
          set({ isLoading: false, error: message });
          throw new Error(message);
        }
      },

      register: async (data: RegisterRequest) => {
        set({ isLoading: true, error: null });

        try {
          const { data: response } = await api.post('/auth/register', data);
          const { user, accessToken, refreshToken } = response.data;

          setAccessToken(accessToken);

          if (refreshToken) {
            setRefreshToken(refreshToken);
          }

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          const message = getApiErrorMessage(error, 'Registration failed. Please try again.');
          set({ isLoading: false, error: message });
          throw new Error(message);
        }
      },

      logout: async () => {
        try {
          await api.post('/auth/logout');
        } catch {
          // Clear local state even if the API is unavailable.
        } finally {
          clearTokens();
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        }
      },

      refreshUser: async () => {
        if (!get().isAuthenticated) {
          return;
        }

        try {
          const { data } = await api.get('/auth/me');
          set({ user: data.data });
        } catch {
          clearTokens();
          set({ user: null, isAuthenticated: false, error: null });
        }
      },

      connectWallet: async (walletAddress: string, signature: string) => {
        set({ isLoading: true, error: null });

        try {
          const { data } = await api.post('/auth/connect-wallet', {
            walletAddress,
            signature,
          });
          set({
            user: data.data,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          const message = getApiErrorMessage(error, 'Failed to connect wallet.');
          set({ isLoading: false, error: message });
          throw new Error(message);
        }
      },

      clearError: () => set({ error: null }),

      setUser: (user: User) => set({ user }),
    }),
    {
      name: 'chainproof-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
