// =============================================================================
// ChainProof — Auth Store (Zustand)
// Manages user authentication state, JWT tokens, and wallet connection
// =============================================================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api, { setAccessToken, setRefreshToken, clearTokens } from '@/lib/api';
import type { User, LoginRequest, RegisterRequest } from '@/types';

interface AuthState {
  // State
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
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
      // ─── Initial State ───────────────────────────────────────────────
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // ─── Login ───────────────────────────────────────────────────────
      login: async (credentials: LoginRequest) => {
        set({ isLoading: true, error: null });
        try {
          const { data } = await api.post('/auth/login', credentials);
          const { user, accessToken, refreshToken } = data.data;

          // Store tokens
          setAccessToken(accessToken);
          setRefreshToken(refreshToken);

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : 'Login failed. Please check your credentials.';
          set({ isLoading: false, error: message });
          throw err;
        }
      },

      // ─── Register ────────────────────────────────────────────────────
      register: async (data: RegisterRequest) => {
        set({ isLoading: true, error: null });
        try {
          const { data: response } = await api.post('/auth/register', data);
          const { user, accessToken, refreshToken } = response.data;

          setAccessToken(accessToken);
          setRefreshToken(refreshToken);

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : 'Registration failed. Please try again.';
          set({ isLoading: false, error: message });
          throw err;
        }
      },

      // ─── Logout ──────────────────────────────────────────────────────
      logout: async () => {
        try {
          await api.post('/auth/logout');
        } catch {
          // Ignore logout API errors — clear local state regardless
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

      // ─── Refresh User Profile ────────────────────────────────────────
      refreshUser: async () => {
        if (!get().isAuthenticated) return;
        try {
          const { data } = await api.get('/auth/me');
          set({ user: data.data });
        } catch {
          // If refresh fails, force logout
          clearTokens();
          set({ user: null, isAuthenticated: false });
        }
      },

      // ─── Connect Wallet ──────────────────────────────────────────────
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
          });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : 'Failed to connect wallet.';
          set({ isLoading: false, error: message });
          throw err;
        }
      },

      // ─── Clear Error ─────────────────────────────────────────────────
      clearError: () => set({ error: null }),

      // ─── Set User (manual override) ──────────────────────────────────
      setUser: (user: User) => set({ user }),
    }),
    {
      name: 'chainproof-auth',
      // Only persist user and isAuthenticated, not tokens or loading states
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
