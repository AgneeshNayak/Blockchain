// =============================================================================
// ChainProof — useHashRecord Hook
// TanStack Query hooks for hash record CRUD operations
// =============================================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import type {
  HashRecord,
  HashComputeResult,
  HashRegisterResult,
  PaginatedResponse,
  RecordFilters,
  DashboardStats,
  ActivityDataPoint,
  TamperAlert,
  AuditLog,
} from '@/types';
import toast from 'react-hot-toast';

// ─── Query Keys ──────────────────────────────────────────────────────────────

export const recordKeys = {
  all: ['records'] as const,
  lists: () => [...recordKeys.all, 'list'] as const,
  list: (filters: RecordFilters) => [...recordKeys.lists(), filters] as const,
  details: () => [...recordKeys.all, 'detail'] as const,
  detail: (id: string) => [...recordKeys.details(), id] as const,
  audit: (id: string) => [...recordKeys.all, 'audit', id] as const,
  versions: (id: string) => [...recordKeys.all, 'versions', id] as const,
  stats: () => ['dashboard', 'stats'] as const,
  activity: () => ['dashboard', 'activity'] as const,
  alerts: () => ['dashboard', 'alerts'] as const,
  auditLogs: (filters?: Record<string, string>) => ['audit-logs', filters] as const,
};

// ─── Fetch Records (paginated) ──────────────────────────────────────────────

export function useRecords(filters: RecordFilters) {
  return useQuery({
    queryKey: recordKeys.list(filters),
    queryFn: async (): Promise<PaginatedResponse<HashRecord>> => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          params.set(key, String(value));
        }
      });
      const { data } = await api.get(`/records?${params.toString()}`);
      return data.data;
    },
    staleTime: 30_000, // 30 seconds
  });
}

// ─── Fetch Single Record ────────────────────────────────────────────────────

export function useRecord(id: string) {
  return useQuery({
    queryKey: recordKeys.detail(id),
    queryFn: async (): Promise<HashRecord> => {
      const { data } = await api.get(`/records/${id}`);
      return data.data;
    },
    enabled: !!id,
  });
}

// ─── Fetch Record Audit Trail ───────────────────────────────────────────────

export function useRecordAudit(id: string) {
  return useQuery({
    queryKey: recordKeys.audit(id),
    queryFn: async (): Promise<AuditLog[]> => {
      const { data } = await api.get(`/records/${id}/audit`);
      return data.data;
    },
    enabled: !!id,
  });
}

// ─── Fetch Record Versions ─────────────────────────────────────────────────

export function useRecordVersions(id: string) {
  return useQuery({
    queryKey: recordKeys.versions(id),
    queryFn: async (): Promise<HashRecord[]> => {
      const { data } = await api.get(`/records/${id}/versions`);
      return data.data;
    },
    enabled: !!id,
  });
}

// ─── Compute Hash (no on-chain registration) ───────────────────────────────

export function useComputeHash() {
  return useMutation({
    mutationFn: async (payload: FormData | { text: string }): Promise<HashComputeResult> => {
      const isFormData = payload instanceof FormData;
      const { data } = await api.post('/hash/compute', payload, {
        headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
      });
      return data.data;
    },
    onError: () => {
      toast.error('Failed to compute hash. Please try again.');
    },
  });
}

// ─── Register Hash On-Chain ─────────────────────────────────────────────────

export function useRegisterHash() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      payload: FormData | { text: string; label: string; dataType: string }
    ): Promise<HashRegisterResult> => {
      const isFormData = payload instanceof FormData;
      const { data } = await api.post('/hash/register', payload, {
        headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
      });
      return data.data;
    },
    onSuccess: (result) => {
      toast.success(`Hash registered! TX: ${result.txHash?.slice(0, 10)}...`);
      // Invalidate records list to reflect new record
      queryClient.invalidateQueries({ queryKey: recordKeys.lists() });
      queryClient.invalidateQueries({ queryKey: recordKeys.stats() });
    },
    onError: () => {
      toast.error('Failed to register hash on-chain. Please try again.');
    },
  });
}

// ─── Batch Register Hashes ──────────────────────────────────────────────────

export function useBatchRegister() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      items: Array<{ text?: string; label: string; dataType: string }>
    ): Promise<HashRegisterResult[]> => {
      const { data } = await api.post('/hash/batch-register', items);
      return data.data;
    },
    onSuccess: (results) => {
      toast.success(`${results.length} hashes registered successfully!`);
      queryClient.invalidateQueries({ queryKey: recordKeys.lists() });
      queryClient.invalidateQueries({ queryKey: recordKeys.stats() });
    },
    onError: () => {
      toast.error('Batch registration failed. Please try again.');
    },
  });
}

// ─── Revoke Record ──────────────────────────────────────────────────────────

export function useRevokeRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await api.delete(`/records/${id}`);
    },
    onSuccess: (_, id) => {
      toast.success('Record revoked successfully.');
      queryClient.invalidateQueries({ queryKey: recordKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: recordKeys.lists() });
      queryClient.invalidateQueries({ queryKey: recordKeys.stats() });
    },
    onError: () => {
      toast.error('Failed to revoke record.');
    },
  });
}

// ─── Dashboard Stats ────────────────────────────────────────────────────────

export function useDashboardStats() {
  return useQuery({
    queryKey: recordKeys.stats(),
    queryFn: async (): Promise<DashboardStats> => {
      const { data } = await api.get('/dashboard/stats');
      return data.data;
    },
    staleTime: 60_000, // 1 minute
  });
}

// ─── Dashboard Activity ─────────────────────────────────────────────────────

export function useDashboardActivity() {
  return useQuery({
    queryKey: recordKeys.activity(),
    queryFn: async (): Promise<ActivityDataPoint[]> => {
      const { data } = await api.get('/dashboard/activity');
      return data.data;
    },
    staleTime: 60_000,
  });
}

// ─── Dashboard Tamper Alerts ────────────────────────────────────────────────

export function useTamperAlerts() {
  return useQuery({
    queryKey: recordKeys.alerts(),
    queryFn: async (): Promise<TamperAlert[]> => {
      const { data } = await api.get('/dashboard/alerts');
      return data.data;
    },
    staleTime: 30_000,
    refetchInterval: 30_000, // Auto-refresh every 30s
  });
}

// ─── Audit Logs (global) ────────────────────────────────────────────────────

export function useAuditLogs(filters?: Record<string, string>) {
  return useQuery({
    queryKey: recordKeys.auditLogs(filters),
    queryFn: async (): Promise<PaginatedResponse<AuditLog>> => {
      const params = new URLSearchParams(filters);
      const { data } = await api.get(`/records/audit?${params.toString()}`);
      return data.data;
    },
    staleTime: 30_000,
  });
}
