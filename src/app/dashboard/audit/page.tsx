// =============================================================================
// ChainProof - Global Audit Log Viewer
// =============================================================================

'use client';

import Link from 'next/link';
import { Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/primitives';
import { useAuditLogs } from '@/hooks/useHashRecord';
import { formatAuditLogDetails, formatRelativeTime, getEtherscanUrl } from '@/lib/utils';

export default function AuditLogPage() {
  const { data: logsData, isLoading } = useAuditLogs({});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-white">
          Global Audit Trail
        </h1>
        <p className="text-sm text-slate-400">
          Immutable ledger of all verified actions across the platform.
        </p>
      </div>

      <Card className="border-slate-800 bg-slate-900/40">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-900/80">
                <tr>
                  <th className="w-32 px-6 py-4 font-medium text-slate-400">Timestamp</th>
                  <th className="w-32 px-6 py-4 font-medium text-slate-400">Action</th>
                  <th className="px-6 py-4 font-medium text-slate-400">Context</th>
                  <th className="px-6 py-4 font-medium text-slate-400">Actor</th>
                  <th className="px-6 py-4 font-medium text-slate-400">Tx Reference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, index) => (
                    <tr key={index}>
                      <td colSpan={5} className="px-6 py-4">
                        <div className="h-6 w-full animate-pulse rounded bg-slate-800/50" />
                      </td>
                    </tr>
                  ))
                ) : !logsData || logsData.items.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                      No audit trails found matching the criteria.
                    </td>
                  </tr>
                ) : (
                  logsData.items.map((log) => {
                    const detailsText = formatAuditLogDetails(log.details);

                    return (
                      <tr key={log.id} className="table-row-hover hover:bg-slate-800/30">
                        <td className="flex h-full items-center gap-1.5 whitespace-nowrap px-6 py-4 pt-5 font-mono text-xs text-slate-500">
                          <Clock className="h-3.5 w-3.5" />
                          {formatRelativeTime(log.createdAt)}
                        </td>
                        <td className="px-6 py-4">
                          <Badge
                            variant={
                              log.action.includes('REGISTER')
                                ? 'success'
                                : log.action.includes('TAMPER')
                                  ? 'danger'
                                  : log.action.includes('REVOKE')
                                    ? 'warning'
                                    : 'default'
                            }
                          >
                            {log.action}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-slate-300">
                          {log.recordId ? (
                            <Link
                              href={`/dashboard/records/${log.recordId}`}
                              className="transition-colors hover:text-violet-400"
                            >
                              {detailsText}
                            </Link>
                          ) : (
                            detailsText
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-slate-400">
                            <span className="rounded bg-slate-900 px-2 py-1 font-mono text-xs">
                              {log.actor.substring(0, 12)}...
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-400">
                          {log.txHash && log.txHash !== 'pending' ? (
                            <a
                              href={getEtherscanUrl(log.txHash)}
                              target="_blank"
                              rel="noreferrer"
                              className="font-mono text-xs text-indigo-400 hover:text-indigo-300 hover:underline"
                            >
                              {log.txHash.slice(0, 10)}...
                            </a>
                          ) : (
                            <span className="text-xs text-slate-600">-</span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
