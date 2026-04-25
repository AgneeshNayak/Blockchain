// =============================================================================
// ChainProof — RecordsTable Component
// Server-side paginated table for hash records
// =============================================================================

'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { formatHash, formatRelativeTime, getDataTypeIcon } from '@/lib/utils';
import { StatusBadge } from './StatusBadge';
import { Input } from '@/components/ui/input';
import { Select, Separator } from '@/components/ui/primitives';
import { Search, SlidersHorizontal, ArrowUpRight, Copy } from 'lucide-react';
import { useRecords } from '@/hooks/useHashRecord';
import { useRecordStore } from '@/store/recordStore';
import { DataType, RecordStatus } from '@/types';
import { copyToClipboard } from '@/lib/utils';
import toast from 'react-hot-toast';

export function RecordsTable() {
  const router = useRouter();
  const { filters, setFilter } = useRecordStore();
  const { data, isLoading, isError } = useRecords(filters);
  const [searchTerm, setSearchTerm] = React.useState(filters.search || '');

  // Debounce search
  React.useEffect(() => {
    const handler = setTimeout(() => {
      setFilter('search', searchTerm);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm, setFilter]);

  const handleCopyHash = async (e: React.MouseEvent, hash: string) => {
    e.stopPropagation();
    await copyToClipboard(hash);
    toast.success('Hash copied to clipboard', { id: 'copy-toast' });
  };

  return (
    <div className="space-y-4">
      
      {/* Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-96">
          <Input
            placeholder="Search by label or hash..."
            icon={<Search className="h-4 w-4" />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Select 
            value={filters.status || ''} 
            onChange={(e) => setFilter('status', e.target.value as RecordStatus || undefined)}
            options={[
              { value: '', label: 'All Statuses' },
              { value: RecordStatus.CONFIRMED, label: 'Confirmed' },
              { value: RecordStatus.PENDING, label: 'Pending' },
              { value: RecordStatus.REVOKED, label: 'Revoked' },
            ]}
            className="w-40"
          />
           <Select 
            value={filters.dataType || ''} 
            onChange={(e) => setFilter('dataType', e.target.value as DataType || undefined)}
            options={[
              { value: '', label: 'All Types' },
              { value: DataType.FILE, label: 'File' },
              { value: DataType.TEXT, label: 'Text' },
              { value: DataType.JSON, label: 'JSON' },
            ]}
            className="w-36"
          />
        </div>
      </div>

      {/* Table Content */}
      <div className="relative w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-900/80">
              <tr>
                <th className="px-4 py-3 font-medium text-slate-400">Label</th>
                <th className="px-4 py-3 font-medium text-slate-400">Type</th>
                <th className="px-4 py-3 font-medium text-slate-400">Hash (Keccak256)</th>
                <th className="px-4 py-3 font-medium text-slate-400">Status</th>
                <th className="px-4 py-3 font-medium text-slate-400">Registered</th>
                <th className="px-4 py-3 font-medium text-slate-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-4 py-4"><div className="h-5 w-40 animate-pulse rounded bg-slate-800" /></td>
                    <td className="px-4 py-4"><div className="h-5 w-16 animate-pulse rounded bg-slate-800" /></td>
                    <td className="px-4 py-4"><div className="h-5 w-32 animate-pulse rounded bg-slate-800" /></td>
                    <td className="px-4 py-4"><div className="h-6 w-20 animate-pulse rounded-full bg-slate-800" /></td>
                    <td className="px-4 py-4"><div className="h-5 w-24 animate-pulse rounded bg-slate-800" /></td>
                    <td className="px-4 py-4"><div className="ml-auto h-8 w-8 animate-pulse rounded bg-slate-800" /></td>
                  </tr>
                ))
              ) : data?.items?.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-slate-500">
                    No records found matching your filters.
                  </td>
                </tr>
              ) : (
                data?.items.map((record) => (
                  <tr 
                    key={record.id} 
                    className="table-row-hover cursor-pointer group"
                    onClick={() => router.push(`/dashboard/records/${record.id}`)}
                  >
                    <td className="px-4 py-3 font-medium text-slate-200">
                      {record.label}
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      <span className="capitalize">{record.dataType.toLowerCase()}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-400">
                      <div className="flex items-center gap-2">
                        {formatHash(record.dataHash)}
                        <button 
                          onClick={(e) => handleCopyHash(e, record.dataHash)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-800 rounded"
                        >
                          <Copy className="h-3 w-3 text-slate-400" />
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={record.status} />
                    </td>
                    <td className="px-4 py-3 text-slate-400 whitespace-nowrap">
                      {formatRelativeTime(record.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Pagination controls could go here, simplified for now */}
      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-800 pt-4">
           <span className="text-sm text-slate-400">
             Showing page {data.page} of {data.totalPages} ({data.total} total)
           </span>
           <div className="flex gap-2">
             <button 
                disabled={data.page === 1}
                onClick={() => setFilter('page', data.page - 1)}
                className="px-3 py-1 rounded border border-slate-700 disabled:opacity-50 text-sm text-slate-300 hover:bg-slate-800"
              >
               Prev
             </button>
             <button 
                disabled={data.page === data.totalPages}
                onClick={() => setFilter('page', data.page + 1)}
                 className="px-3 py-1 rounded border border-slate-700 disabled:opacity-50 text-sm text-slate-300 hover:bg-slate-800"
              >
               Next
             </button>
           </div>
        </div>
      )}
    </div>
  );
}
