// =============================================================================
// ChainProof — StatusBadge Component
// Status indicator with colors and pulsing animations for records
// =============================================================================

import { Badge } from '@/components/ui/primitives';
import { RecordStatus } from '@/types';
import { CheckCircle2, Clock, AlertTriangle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StatusBadge({ status, className }: { status: RecordStatus; className?: string }) {
  switch (status) {
    case RecordStatus.PENDING:
      return (
        <Badge variant="warning" className={className}>
          <div className="mr-1 h-2 w-2 rounded-full bg-amber-400 status-dot-pulse" />
          Pending
        </Badge>
      );
    case RecordStatus.CONFIRMED:
      return (
        <Badge variant="success" className={className}>
          <CheckCircle2 className="mr-1 h-3.5 w-3.5 text-emerald-400" />
          Confirmed
        </Badge>
      );
    case RecordStatus.FAILED:
      return (
        <Badge variant="danger" className={className}>
          <XCircle className="mr-1 h-3.5 w-3.5 text-red-400" />
          Failed
        </Badge>
      );
    case RecordStatus.REVOKED:
      return (
        <Badge variant="muted" className={className}>
          <span className="mr-1 line-through opacity-70">Revoked</span>
        </Badge>
      );
    default:
      return null;
  }
}

export function VerifyResultBadge({ result, className }: { result: 'MATCH' | 'TAMPERED' | 'NOT_FOUND', className?: string }) {
  if (result === 'MATCH') {
    return (
      <Badge variant="success" className={cn("px-3 py-1", className)}>
        <CheckCircle2 className="mr-1.5 h-4 w-4 text-emerald-400" />
        Integrity Verified
      </Badge>
    );
  }
  if (result === 'TAMPERED') {
    return (
      <Badge variant="danger" className={cn("px-3 py-1", className)}>
        <AlertTriangle className="mr-1.5 h-4 w-4 text-red-400 animate-pulse" />
        Tampering Detected
      </Badge>
    );
  }
  return (
    <Badge variant="muted" className={cn("px-3 py-1", className)}>
      <Clock className="mr-1.5 h-4 w-4" />
      Record Not Found
    </Badge>
  );
}
