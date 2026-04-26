// =============================================================================
// ChainProof - Record Detail Page
// Full details, hashes, verifications history for a single record
// =============================================================================

'use client';

import { use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Clock, FileCheck2, History, Key, Link as LinkIcon, User } from 'lucide-react';
import { HashDisplay } from '@/components/hash/HashDisplay';
import { StatusBadge } from '@/components/records/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge, Separator, Skeleton } from '@/components/ui/primitives';
import { useRecord, useRecordAudit } from '@/hooks/useHashRecord';
import {
  formatAuditLogDetails,
  formatFileSize,
  formatRelativeTime,
  getEtherscanUrl,
} from '@/lib/utils';

export default function RecordDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: record, isLoading: isLoadingRecord } = useRecord(id);
  const { data: auditLogs, isLoading: isLoadingAudit } = useRecordAudit(id);

  if (isLoadingRecord) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48 rounded-lg" />
        <Skeleton className="h-64 w-full rounded-xl" />
        <Skeleton className="h-96 w-full rounded-xl" />
      </div>
    );
  }

  if (!record) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center text-center">
        <div className="mb-4 rounded-full bg-red-500/10 p-4">
          <Key className="h-8 w-8 text-red-500" />
        </div>
        <h2 className="mb-2 text-2xl font-bold text-white">Record Not Found</h2>
        <p className="mb-6 text-slate-400">
          The requested cryptographic proof does not exist or has been removed.
        </p>
        <Button onClick={() => router.back()}>Go Back</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/50 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="mb-1 flex items-center gap-3 text-2xl font-bold tracking-tight text-white">
            {record.label}
            <StatusBadge status={record.status} />
          </h1>
          <p className="flex items-center gap-2 font-mono text-xs text-slate-500">ID: {record.id}</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-6 md:col-span-2">
          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader className="border-b border-slate-800/50 pb-4">
              <CardTitle className="text-lg">Cryptographic Evidence</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Data Type
                  </p>
                  <p className="text-sm capitalize text-slate-200">{record.dataType.toLowerCase()}</p>
                </div>
                {record.fileSizeBytes ? (
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Data Size
                    </p>
                    <p className="text-sm text-slate-200">{formatFileSize(record.fileSizeBytes)}</p>
                  </div>
                ) : null}
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Registration Time
                  </p>
                  <p className="text-sm text-slate-200">{new Date(record.createdAt).toLocaleString()}</p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Registered By
                  </p>
                  <p className="flex items-center gap-2 text-sm text-slate-200">
                    <User className="h-4 w-4 text-slate-500" />
                    {record.userId || 'System'}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <HashDisplay
                  hash={record.sha256Hash}
                  label="Original File Hash (SHA-256)"
                  variant="sha256"
                  animate={false}
                />
                <HashDisplay
                  hash={record.dataHash}
                  label="On-Chain Hash (Keccak-256)"
                  variant="keccak256"
                  animate={false}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader className="border-b border-slate-800/50 pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <History className="h-5 w-5 text-slate-400" />
                Audit & Verification History
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              {isLoadingAudit ? (
                <div className="space-y-4">
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                </div>
              ) : !auditLogs || auditLogs.length === 0 ? (
                <p className="py-8 text-center text-slate-500">No audit history found for this record.</p>
              ) : (
                <div className="relative ml-3 space-y-6 border-l border-slate-800 pb-4">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="relative pl-6">
                      <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(124,58,237,0.8)]" />
                      <div className="mb-1 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                        <span className="inline-block w-fit rounded bg-slate-800/50 px-2.5 py-0.5 text-sm font-medium text-violet-300">
                          {log.action}
                        </span>
                        <span className="flex flex-nowrap items-center gap-1.5 whitespace-nowrap text-xs text-slate-500">
                          <Clock className="h-3.5 w-3.5" />
                          {formatRelativeTime(log.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400">{formatAuditLogDetails(log.details)}</p>
                      {log.txHash && log.txHash.length > 5 ? (
                        <a
                          href={getEtherscanUrl(log.txHash)}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 flex items-center gap-1 font-mono text-xs text-indigo-400 hover:text-indigo-300"
                        >
                          {log.txHash.slice(0, 14)}...{log.txHash.slice(-10)}
                          <LinkIcon className="h-3 w-3" />
                        </a>
                      ) : null}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-slate-800 bg-slate-900/50">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Network Context</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {record.txHash ? (
                <div className="rounded-lg border border-indigo-500/20 bg-indigo-500/5 p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-400">
                    Transaction Hash
                  </p>
                  <a
                    href={getEtherscanUrl(record.txHash)}
                    target="_blank"
                    rel="noreferrer"
                    className="mb-3 block break-all font-mono text-sm text-slate-300 hover:text-white hover:underline"
                  >
                    {record.txHash}
                  </a>
                  <div className="mt-4 flex items-center gap-2 text-xs">
                    <span className="text-slate-500">Chain:</span>
                    <Badge variant="default" className="text-[10px]">
                      Sepolia {record.chainId}
                    </Badge>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4 text-center">
                  <p className="text-sm text-amber-500/80">Transaction pending on-chain confirmation.</p>
                </div>
              )}

              <Separator />

              <div className="space-y-3 pt-2">
                <Button
                  asChild
                  className="w-full bg-gradient-to-r from-emerald-600 to-green-600 shadow-emerald-500/25 hover:from-emerald-500 hover:to-green-500"
                >
                  <Link href={`/dashboard/verify?id=${record.id}`}>
                    <FileCheck2 className="mr-2 h-4 w-4" />
                    Verify this Record
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
