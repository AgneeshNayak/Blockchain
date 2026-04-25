// =============================================================================
// ChainProof — useVerify Hook
// Client-side hash computation via Web Crypto API + backend verification
// =============================================================================

'use client';

import { useState, useCallback } from 'react';
import api from '@/lib/api';
import { computeSHA256 } from '@/lib/utils';
import type { HashVerifyResult, FileVerifyResult, VerifyResult } from '@/types';

interface UseVerifyReturn {
  // State
  isComputing: boolean;
  isVerifying: boolean;
  clientHash: string | null;
  verifyResult: FileVerifyResult | null;
  error: string | null;

  // Actions
  computeClientSideHash: (input: File | string) => Promise<string>;
  verifyAgainstRecord: (recordId: string, input: File | string) => Promise<FileVerifyResult>;
  verifyByHash: (hash: string) => Promise<HashVerifyResult>;
  reset: () => void;
}

/**
 * Hook for client-side hash computation and on-chain verification
 * Uses Web Crypto API for SHA-256 computation in the browser
 */
export function useVerify(): UseVerifyReturn {
  const [isComputing, setIsComputing] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [clientHash, setClientHash] = useState<string | null>(null);
  const [verifyResult, setVerifyResult] = useState<FileVerifyResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  /**
   * Compute SHA-256 hash client-side using Web Crypto API
   * Supports both File objects and raw text strings
   */
  const computeClientSideHash = useCallback(async (input: File | string): Promise<string> => {
    setIsComputing(true);
    setError(null);

    try {
      let hash: string;

      if (input instanceof File) {
        // Read file as ArrayBuffer and compute hash
        const buffer = await input.arrayBuffer();
        hash = await computeSHA256(buffer);
      } else {
        // Compute hash from text string
        hash = await computeSHA256(input);
      }

      setClientHash(hash);
      return hash;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to compute hash';
      setError(message);
      throw err;
    } finally {
      setIsComputing(false);
    }
  }, []);

  /**
   * Verify data against a registered record
   * Uploads the data to compute server-side hash and compares with on-chain record
   */
  const verifyAgainstRecord = useCallback(
    async (recordId: string, input: File | string): Promise<FileVerifyResult> => {
      setIsVerifying(true);
      setError(null);

      try {
        let response;

        if (input instanceof File) {
          const formData = new FormData();
          formData.append('file', input);
          formData.append('recordId', recordId);
          response = await api.post('/hash/verify-file', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          });
        } else {
          response = await api.post('/hash/verify-file', {
            text: input,
            recordId,
          });
        }

        const result = response.data.data as FileVerifyResult;
        setVerifyResult(result);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Verification failed';
        setError(message);
        throw err;
      } finally {
        setIsVerifying(false);
      }
    },
    []
  );

  /**
   * Verify by hash directly — queries on-chain and database
   */
  const verifyByHash = useCallback(async (hash: string): Promise<HashVerifyResult> => {
    setIsVerifying(true);
    setError(null);

    try {
      const { data } = await api.get(`/hash/verify/${hash}`);
      const result = data.data as HashVerifyResult;

      // Convert to FileVerifyResult format for consistent display
      setVerifyResult({
        result: result.exists
          ? result.match
            ? ('MATCH' as VerifyResult)
            : ('TAMPERED' as VerifyResult)
          : ('NOT_FOUND' as VerifyResult),
        record: result.record,
        diff: null,
      });

      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Verification failed';
      setError(message);
      throw err;
    } finally {
      setIsVerifying(false);
    }
  }, []);

  /**
   * Reset all verification state
   */
  const reset = useCallback(() => {
    setIsComputing(false);
    setIsVerifying(false);
    setClientHash(null);
    setVerifyResult(null);
    setError(null);
  }, []);

  return {
    isComputing,
    isVerifying,
    clientHash,
    verifyResult,
    error,
    computeClientSideHash,
    verifyAgainstRecord,
    verifyByHash,
    reset,
  };
}
