// =============================================================================
// ChainProof — TamperAlerts Component
// Live feed of recent tamper attempts
// =============================================================================

'use client';

import { useTamperAlerts } from '@/hooks/useHashRecord';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/primitives';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { formatRelativeTime } from '@/lib/utils';
import Link from 'next/link';

export function TamperAlerts() {
  const { data: alerts, isLoading } = useTamperAlerts();

  if (isLoading) {
    return <Skeleton className="h-[400px] w-full rounded-xl" />;
  }

  return (
    <Card className="h-full border-slate-800 bg-slate-900/50 flex flex-col">
      <CardHeader className="pb-3 border-b border-slate-800/50">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium text-slate-200 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            Security Alerts
          </CardTitle>
          {alerts && alerts.length > 0 && (
            <span className="flex h-6 items-center rounded-full bg-red-500/10 px-2.5 text-xs font-semibold text-red-400">
              {alerts.length} New
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0 flex-1 overflow-hidden">
        {(!alerts || alerts.length === 0) ? (
          <div className="flex h-[300px] flex-col items-center justify-center p-6 text-center">
            <div className="mb-4 rounded-full bg-emerald-500/10 p-4">
              <ShieldCheck className="h-8 w-8 text-emerald-500" />
            </div>
            <h3 className="mb-1 font-medium text-slate-200">Network Secure</h3>
            <p className="text-sm text-slate-500">No data tampering attempts detected recently.</p>
          </div>
        ) : (
          <div className="flex h-[300px] flex-col overflow-y-auto custom-scrollbar">
            {alerts.map((alert, index) => (
              <Link
                key={alert.id}
                href={`/dashboard/records/${alert.recordId}`}
                className="group flex flex-col gap-1 border-b border-slate-800/50 p-4 transition-colors hover:bg-slate-800/50 last:border-0"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-red-400">Tamper Attempt Detected</span>
                  <span className="text-xs text-slate-500">{formatRelativeTime(alert.detectedAt)}</span>
                </div>
                <p className="text-sm text-slate-300 font-medium truncate">
                  Record: {alert.recordLabel}
                </p>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                  {alert.details || "A verification attempt failed, indicating the provided data does not match the on-chain cryptographic proof."}
                </p>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
