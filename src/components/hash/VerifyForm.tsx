// =============================================================================
// ChainProof — VerifyForm Component
// Verify records via File Upload or Direct Hash input
// =============================================================================

'use client';

import * as React from 'react';
import { FileDropZone } from './FileDropZone';
import { HashDisplay } from './HashDisplay';
import { VerifyResultBadge } from '@/components/records/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent, Label } from '@/components/ui/primitives';
import { useVerify } from '@/hooks/useVerify';
import { Search, RotateCcw } from 'lucide-react';
import { formatRelativeTime } from '@/lib/utils';
import Link from 'next/link';

export function VerifyForm({ 
  prefilledRecordId = '' 
}: { 
  prefilledRecordId?: string 
}) {
  const { verifyAgainstRecord, verifyByHash, verifyResult, isVerifying, reset } = useVerify();
  
  const [recordId, setRecordId] = React.useState(prefilledRecordId);
  const [directHash, setDirectHash] = React.useState('');

  const [activeTab, setActiveTab] = React.useState<string>(prefilledRecordId ? 'by-id' : 'by-hash');

  const handleFileUpload = async (file: File | null) => {
    if (!file || !recordId) return;
    await verifyAgainstRecord(recordId, file);
  };

  const handleHashVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!directHash) return;
    await verifyByHash(directHash);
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
          <TabsList className="grid w-full grid-cols-2 mb-6">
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
                onChange={(e) => setRecordId(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Upload file to verify against record</Label>
              <div className={!recordId ? 'opacity-50 pointer-events-none' : ''}>
                <FileDropZone 
                  onFileSelect={handleFileUpload} 
                  isLoading={isVerifying} 
                />
              </div>
              {!recordId && (
                <p className="text-xs text-amber-400 mt-1">Please enter a Verification ID first.</p>
              )}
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
                    onChange={(e) => setDirectHash(e.target.value)}
                    className="font-mono text-sm"
                  />
                  <Button type="submit" disabled={!directHash || isVerifying} isLoading={isVerifying}>
                    <Search className="h-4 w-4 mr-2" />
                    Verify
                  </Button>
                </div>
              </div>
              <p className="text-xs text-slate-500">
                Queries the blockchain directly to confirm if this exact hash has been registered.
              </p>
            </form>
          </TabsContent>
        </Tabs>
      ) : (
        <div className="space-y-6 animate-slide-in-up">
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col items-center text-center">
            
            <VerifyResultBadge result={verifyResult.result} className="mb-6 scale-110" />

            {verifyResult.record ? (
              <div className="w-full space-y-4 text-left">
                <div className="grid gap-4 md:grid-cols-2 bg-slate-900 rounded-lg p-4 border border-slate-800">
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">Label</span>
                    <span className="text-sm font-medium text-slate-200">{verifyResult.record.label}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">Registered</span>
                    <span className="text-sm font-medium text-slate-200">{formatRelativeTime(verifyResult.record.createdAt)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {verifyResult.diff && (
                     <div className="space-y-1">
                      <Label className="text-xs text-slate-400">Provided File Hash (SHA-256)</Label>
                      <div className="rounded border border-red-500/30 bg-red-400/10 p-2 font-mono text-xs text-red-200 break-all">
                        {verifyResult.diff.providedHash}
                      </div>
                     </div>
                  )}
                  
                  <div className="space-y-1">
                    <Label className="text-xs text-slate-400">On-Chain Hash (Keccak-256)</Label>
                    <HashDisplay hash={verifyResult.record.dataHash} variant="keccak256" animate={false} />
                  </div>
                </div>
                
                <div className="pt-4 flex justify-center w-full">
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/dashboard/records/${verifyResult.record.id}`}>
                      View Full Audit Trail
                    </Link>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-8 text-center w-full">
                <p className="text-slate-400 mb-2">No matching record found on the blockchain.</p>
                <p className="text-sm text-slate-500 mb-6">This data has not been registered or was altered before registration.</p>
              </div>
            )}
            
            <Button variant="ghost" onClick={handleReset} className="mt-4 w-full">
              <RotateCcw className="h-4 w-4 mr-2" />
              Verify Another
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
