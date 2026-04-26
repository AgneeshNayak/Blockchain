// =============================================================================
// ChainProof - useVerify Hook
// Client-side hash computation via Web Crypto API + backend verification
// =============================================================================

'use client';

import { useCallback, useState } from 'react';
import api, { getApiErrorMessage } from '@/lib/api';
import { computeSHA256 } from '@/lib/utils';
import type { FileVerifyResult, HashVerifyResult, VerifyResult } from '@/types';

interface UseVerifyReturn {
  isComputing: boolean;
  isVerifying: boolean;
  clientHash: string | null;
  verifyResult: FileVerifyResult | null;
  error: string | null;
  computeClientSideHash: (input: File | string) => Promise<string>;
  verifyAgainstRecord: (recordId: string, input: File | string) => Promise<FileVerifyResult>;
  verifyByHash: (hash: string) => Promise<HashVerifyResult>;
  reset: () => void;
}

export function useVerify(): UseVerifyReturn {
  const [isComputing, setIsComputing] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [clientHash, setClientHash] = useState<string | null>(null);
  const [verifyResult, setVerifyResult] = useState<FileVerifyResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const computeClientSideHash = useCallback(async (input: File | string): Promise<string> => {
    setIsComputing(true);
    setError(null);

    try {
      const hash =
        input instanceof File
          ? await computeSHA256(await input.arrayBuffer())
          : await computeSHA256(input);

      setClientHash(hash);
      return hash;
    } catch (error) {
      const message = getApiErrorMessage(error, 'Failed to compute hash.');
      setError(message);
      throw new Error(message);
    } finally {
      setIsComputing(false);
    }
  }, []);

  const verifyAgainstRecord = useCallback(
    async (recordId: string, input: File | string): Promise<FileVerifyResult> => {
      setIsVerifying(true);
      setError(null);
      setVerifyResult(null);

      try {
        const response =
          input instanceof File
            ? await (() => {
                const formData = new FormData();
                formData.append('file', input);
                formData.append('recordId', recordId);
                return api.post('/hash/verify-file', formData, {
                  headers: { 'Content-Type': 'multipart/form-data' },
                });
              })()
            : await api.post('/hash/verify-file', {
                text: input,
                recordId,
              });

        const result = response.data.data as FileVerifyResult;
        setVerifyResult(result);
        return result;
      } catch (error) {
        const message = getApiErrorMessage(error, 'Verification failed.');
        setError(message);
        throw new Error(message);
      } finally {
        setIsVerifying(false);
      }
    },
    []
  );

  const verifyByHash = useCallback(async (hash: string): Promise<HashVerifyResult> => {
    setIsVerifying(true);
    setError(null);
    setVerifyResult(null);

    try {
      const { data } = await api.get(`/hash/verify/${hash}`);
      const result = data.data as HashVerifyResult;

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
    } catch (error) {
      const message = getApiErrorMessage(error, 'Verification failed.');
      setError(message);
      throw new Error(message);
    } finally {
      setIsVerifying(false);
    }
  }, []);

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
