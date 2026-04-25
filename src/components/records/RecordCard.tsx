// =============================================================================
// ChainProof — RecordCard Component
// Simplified view for dashboard 'Recent Records' section
// =============================================================================

import Link from 'next/link';
import { HashRecord } from '@/types';
import { formatHash, formatRelativeTime } from '@/lib/utils';
import { StatusBadge } from './StatusBadge';
import { FileText, Type, Database, Globe, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function RecordCard({ record }: { record: HashRecord }) {
  const getIcon = () => {
    switch (record.dataType) {
      case 'FILE': return <FileText className="h-4 w-4" />;
      case 'TEXT': return <Type className="h-4 w-4" />;
      case 'DATABASE_SNAPSHOT': return <Database className="h-4 w-4" />;
      case 'API_RESPONSE': return <Globe className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <Link
      href={`/dashboard/records/${record.id}`}
      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4 transition-all hover:border-violet-500/30 hover:bg-slate-800/60"
    >
      <div className="flex items-start sm:items-center gap-4">
        <div className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border shadow-sm",
          record.status === 'CONFIRMED' ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 
          record.status === 'PENDING' ? 'border-amber-500/20 bg-amber-500/10 text-amber-400' :
          'border-slate-700 bg-slate-800 text-slate-400'
        )}>
          {getIcon()}
        </div>
        
        <div>
          <h4 className="font-medium text-slate-200 group-hover:text-violet-300 transition-colors">
            {record.label}
          </h4>
          <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
            <span className="font-mono">{formatHash(record.dataHash, 4)}</span>
            <span className="h-1 w-1 rounded-full bg-slate-700" />
            <span>{formatRelativeTime(record.createdAt)}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
        <StatusBadge status={record.status} />
        <ChevronRight className="h-4 w-4 text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-slate-400" />
      </div>
    </Link>
  );
}
