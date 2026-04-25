// =============================================================================
// ChainProof — HashDisplay Component
// Monospace, animated hash string with copy to clipboard functionality
// =============================================================================

'use client';

import * as React from 'react';
import { Copy, Check } from 'lucide-react';
import { cn, copyToClipboard } from '@/lib/utils';

interface HashDisplayProps {
  hash: string;
  label?: string;
  variant?: 'sha256' | 'keccak256';
  animate?: boolean;
}

export function HashDisplay({ hash, label, variant = 'sha256', animate = true }: HashDisplayProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(hash);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isKeccak = variant === 'keccak256';

  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </p>
      )}
      <div
        className={cn(
          'group relative flex items-center justify-between overflow-hidden rounded-lg border bg-slate-900/80 p-3 pr-12 text-sm',
          isKeccak
            ? 'border-indigo-500/30 text-indigo-200 shadow-[inset_0_0_12px_rgba(99,102,241,0.05)]'
            : 'border-violet-500/30 text-violet-200 shadow-[inset_0_0_12px_rgba(124,58,237,0.05)]'
        )}
      >
        <div className="font-mono-hash w-full overflow-hidden text-ellipsis whitespace-nowrap">
          {animate ? (
            <span className="flex">
              {hash.split('').map((char, i) => (
                <span
                  key={i}
                  className="hash-char inline-block"
                  style={{ animationDelay: `${i * 0.01}s` }}
                >
                  {char}
                </span>
              ))}
            </span>
          ) : (
            hash
          )}
        </div>

        <button
          onClick={handleCopy}
          className={cn(
            'absolute right-2 flex h-8 w-8 items-center justify-center rounded-md bg-slate-800 transition-colors hover:bg-slate-700',
            copied && 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
          )}
          title="Copy hash"
        >
          {copied ? (
            <Check className="h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4 text-slate-400 group-hover:text-white" />
          )}
        </button>
      </div>
    </div>
  );
}
