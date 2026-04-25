// =============================================================================
// ChainProof — FileDropZone Component
// Drag and drop file upload with hash preview and progress
// =============================================================================

'use client';

import * as React from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File as FileIcon, X, CheckCircle2 } from 'lucide-react';
import { cn, formatFileSize } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface FileDropZoneProps {
  onFileSelect: (file: File | null) => void;
  maxSizeMs?: number;
  isLoading?: boolean;
}

export function FileDropZone({
  onFileSelect,
  maxSizeMs = 50 * 1024 * 1024,
  isLoading = false,
}: FileDropZoneProps) {
  const [file, setFile] = React.useState<File | null>(null);

  const onDrop = React.useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    maxSize: maxSizeMs,
    multiple: false,
  });

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    onFileSelect(null);
  };

  if (file) {
    return (
      <div className="relative overflow-hidden rounded-xl border border-violet-500/30 bg-violet-500/5 p-4 transition-all">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-violet-600/20">
            <FileIcon className="h-6 w-6 text-violet-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-200">{file.name}</p>
            <p className="mt-1 text-xs text-slate-500">
              {formatFileSize(file.size)} • {file.type || 'Unknown type'}
            </p>
          </div>
          {isLoading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
          ) : (
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          )}
          <Button
            size="icon"
            variant="ghost"
            onClick={clearFile}
            className="h-8 w-8 text-slate-400 hover:text-red-400"
            disabled={isLoading}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={cn(
        'group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 bg-slate-900/50 p-10 text-center transition-all duration-200 hover:bg-slate-800/50',
        isDragActive && 'border-violet-500 bg-violet-500/5',
        isDragReject && 'border-red-500 bg-red-500/5'
      )}
    >
      <input {...getInputProps()} />
      <div className="rounded-full bg-slate-800 p-4 transition-transform group-hover:scale-110 group-hover:bg-violet-600/20">
        <UploadCloud
          className={cn(
            'h-8 w-8 text-slate-400 transition-colors group-hover:text-violet-400',
            isDragActive && 'text-violet-400'
          )}
        />
      </div>
      <div className="mt-4">
        <p className="text-sm font-medium text-slate-200">
          <span className="text-violet-400 hover:underline">Click to upload</span> or drag and
          drop
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Any file type up to {formatFileSize(maxSizeMs)}
        </p>
      </div>
    </div>
  );
}
