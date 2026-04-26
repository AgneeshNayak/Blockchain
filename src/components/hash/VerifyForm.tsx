// =============================================================================
// ChainProof - VerifyForm Component
// Verify records via File Upload or Direct Hash input
// =============================================================================

'use client';

import * as React from 'react';
import Link from 'next/link';
import { RotateCcw, Search } from 'lucide-react';
import { FileDropZone } from './FileDropZone';
import { HashDisplay } from './HashDisplay';
import { VerifyResultBadge } from '@/components/records/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/primitives';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useVerify } from '@/hooks/useVerify';
import { formatRelativeTime } from '@/lib/utils';

export function VerifyForm({
  prefilledRecordId = '',
}: {
  prefilledRecordId?: string;
}) {
  const { verifyAgainstRecord, verifyByHash, verifyResult, isVerifying, reset, error } = useVerify();
  const [recordId, setRecordId] = React.useState(prefilledRecordId);
  const [directHash, setDirectHash] = React.useState('');
  const [activeTab, setActiveTab] = React.useState<string>(prefilledRecordId ? 'by-id' : 'by-hash');

  const handleFileUpload = async (file: File | null) => {
    if (!file || !recordId) {
      return;
    }

    try {
      await verifyAgainstRecord(recordId, file);
    } catch {
      // The hook exposes the formatted error message.
    }
  };

  const handleHashVerify = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!directHash) {
      return;
    }

    try {
      await verifyByHash(directHash);
    } catch {
      // The hook exposes the formatted error message.
    }
  };

  const handleReset = () => {
    reset();
    if (activeTab === 'by-hash') {
      setDirectHash('');
    }
  };

  return (
    <div className="space-y-6">
      {!verifyResult ? (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6 grid w-full grid-cols-2">
            <TabsTrigger value="by-id">Verify via Document</TabsTrigger>
            <TabsTrigger value="by-hash">Verify via Hash</TabsTrigger>
          </TabsList>

          <TabsContent value="by-id" className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="recordId">Verification ID / Record ID</Label>
              <Input
                id="recordId"
                placeholder="chp_..."
                value={recordId}
                onChange={(event) => setRecordId(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Upload file to verify against record</Label>
              <div className={!recordId ? 'pointer-events-none opacity-50' : ''}>
                <FileDropZone onFileSelect={handleFileUpload} isLoading={isVerifying} />
              </div>
              {!recordId ? (
                <p className="mt-1 text-xs text-amber-400">
                  Please enter a Verification ID first.
                </p>
              ) : null}
            </div>
          </TabsContent>

          <TabsContent value="by-hash" className="space-y-6">
            <form onSubmit={handleHashVerify} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hashInput">Cryptographic Hash</Label>
                <div className="flex gap-3">
                  <Input
                    id="hashInput"
                    placeholder="Enter SHA-256 or Keccak-256 hash"
                    value={directHash}
                    onChange={(event) => setDirectHash(event.target.value)}
                    className="font-mono text-sm"
                  />
                  <Button type="submit" disabled={!directHash || isVerifying} isLoading={isVerifying}>
                    <Search className="mr-2 h-4 w-4" />
                    Verify
                  </Button>
                </div>
              </div>
              <p className="text-xs text-slate-500">
                Queries the blockchain directly to confirm if this exact hash has been registered.
              </p>
            </form>
          </TabsContent>

          {error ? (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          ) : null}
        </Tabs>
      ) : (
        <div className="space-y-6 animate-slide-in-up">
          <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-center">
            <VerifyResultBadge result={verifyResult.result} className="mb-6 scale-110" />

            {verifyResult.record ? (
              <div className="w-full space-y-4 text-left">
                <div className="grid gap-4 rounded-lg border border-slate-800 bg-slate-900 p-4 md:grid-cols-2">
                  <div>
                    <span className="mb-1 block text-xs uppercase tracking-wider text-slate-500">Label</span>
                    <span className="text-sm font-medium text-slate-200">{verifyResult.record.label}</span>
                  </div>
                  <div>
                    <span className="mb-1 block text-xs uppercase tracking-wider text-slate-500">
                      Registered
                    </span>
                    <span className="text-sm font-medium text-slate-200">
                      {formatRelativeTime(verifyResult.record.createdAt)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {verifyResult.diff ? (
                    <div className="space-y-1">
                      <Label className="text-xs text-slate-400">Provided File Hash (SHA-256)</Label>
                      <div className="break-all rounded border border-red-500/30 bg-red-400/10 p-2 font-mono text-xs text-red-200">
                        {verifyResult.diff.providedHash}
                      </div>
                    </div>
                  ) : null}

                  <div className="space-y-1">
                    <Label className="text-xs text-slate-400">On-Chain Hash (Keccak-256)</Label>
                    <HashDisplay hash={verifyResult.record.dataHash} variant="keccak256" animate={false} />
                  </div>
                </div>

                <div className="flex w-full justify-center pt-4">
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/dashboard/records/${verifyResult.record.id}`}>View Full Audit Trail</Link>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="w-full py-8 text-center">
                <p className="mb-2 text-slate-400">No matching record found on the blockchain.</p>
                <p className="mb-6 text-sm text-slate-500">
                  This data has not been registered or was altered before registration.
                </p>
              </div>
            )}

            <Button variant="ghost" onClick={handleReset} className="mt-4 w-full">
              <RotateCcw className="mr-2 h-4 w-4" />
              Verify Another
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
