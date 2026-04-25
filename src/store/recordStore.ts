// =============================================================================
// ChainProof — Record Store (Zustand)
// Manages record filtering, selection, and UI state for the records view
// =============================================================================

import { create } from 'zustand';
import type { RecordFilters, RecordStatus, DataType } from '@/types';

interface RecordState {
  // Filters
  filters: RecordFilters;
  setFilter: <K extends keyof RecordFilters>(key: K, value: RecordFilters[K]) => void;
  resetFilters: () => void;

  // Selection (for bulk actions)
  selectedIds: Set<string>;
  toggleSelect: (id: string) => void;
  selectAll: (ids: string[]) => void;
  clearSelection: () => void;

  // UI state
  viewMode: 'table' | 'grid';
  setViewMode: (mode: 'table' | 'grid') => void;
  expandedRowId: string | null;
  setExpandedRow: (id: string | null) => void;
}

const DEFAULT_FILTERS: RecordFilters = {
  page: 1,
  pageSize: 20,
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export const useRecordStore = create<RecordState>()((set, get) => ({
  // ─── Filters ─────────────────────────────────────────────────────────
  filters: { ...DEFAULT_FILTERS },

  setFilter: (key, value) => {
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: value,
        // Reset to page 1 when any filter changes (except page itself)
        ...(key !== 'page' ? { page: 1 } : {}),
      },
    }));
  },

  resetFilters: () => {
    set({ filters: { ...DEFAULT_FILTERS } });
  },

  // ─── Selection ───────────────────────────────────────────────────────
  selectedIds: new Set<string>(),

  toggleSelect: (id: string) => {
    set((state) => {
      const next = new Set(state.selectedIds);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return { selectedIds: next };
    });
  },

  selectAll: (ids: string[]) => {
    set({ selectedIds: new Set(ids) });
  },

  clearSelection: () => {
    set({ selectedIds: new Set() });
  },

  // ─── UI State ────────────────────────────────────────────────────────
  viewMode: 'table',
  setViewMode: (mode) => set({ viewMode: mode }),

  expandedRowId: null,
  setExpandedRow: (id) => set({ expandedRowId: id }),
}));
