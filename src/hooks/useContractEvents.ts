// =============================================================================
// ChainProof — useContractEvents Hook
// Listen to on-chain HashRegistry events via wagmi/viem
// =============================================================================

'use client';

import { useEffect } from 'react';
import { useWatchContractEvent } from 'wagmi';
import { useQueryClient } from '@tanstack/react-query';
import { recordKeys } from '@/hooks/useHashRecord';
import toast from 'react-hot-toast';
import { formatHash } from '@/lib/utils';

// HashRegistry ABI (only events we listen to)
const HASH_REGISTRY_EVENTS_ABI = [
  {
    type: 'event',
    name: 'HashRegistered',
    inputs: [
      { name: 'dataHash', type: 'bytes32', indexed: true },
      { name: 'registeredBy', type: 'address', indexed: true },
      { name: 'label', type: 'string', indexed: false },
      { name: 'dataType', type: 'string', indexed: false },
      { name: 'timestamp', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'HashVerified',
    inputs: [
      { name: 'dataHash', type: 'bytes32', indexed: true },
      { name: 'verifiedBy', type: 'address', indexed: true },
      { name: 'isValid', type: 'bool', indexed: false },
      { name: 'timestamp', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'HashRevoked',
    inputs: [
      { name: 'dataHash', type: 'bytes32', indexed: true },
      { name: 'revokedBy', type: 'address', indexed: true },
      { name: 'timestamp', type: 'uint256', indexed: false },
    ],
  },
] as const;

const HASH_REGISTRY_ADDRESS = process.env.NEXT_PUBLIC_HASH_REGISTRY_ADDRESS as `0x${string}` | undefined;

/**
 * Watch on-chain contract events in real-time
 * Uses wagmi's useWatchContractEvent for efficient event subscription
 */
export function useContractEvents(): void {
  const queryClient = useQueryClient();

  // Watch HashRegistered events
  useWatchContractEvent({
    address: HASH_REGISTRY_ADDRESS,
    abi: HASH_REGISTRY_EVENTS_ABI,
    eventName: 'HashRegistered',
    enabled: !!HASH_REGISTRY_ADDRESS,
    onLogs: (logs) => {
      logs.forEach((log) => {
        const args = log.args as {
          dataHash?: string;
          label?: string;
        };
        if (args.dataHash) {
          toast.success(
            `⛓️ New hash registered: ${args.label || formatHash(args.dataHash)}`,
            { duration: 5000 }
          );
          queryClient.invalidateQueries({ queryKey: recordKeys.lists() });
          queryClient.invalidateQueries({ queryKey: recordKeys.stats() });
        }
      });
    },
    onError: (error) => {
      console.error('Contract event error (HashRegistered):', error);
    },
  });

  // Watch HashVerified events
  useWatchContractEvent({
    address: HASH_REGISTRY_ADDRESS,
    abi: HASH_REGISTRY_EVENTS_ABI,
    eventName: 'HashVerified',
    enabled: !!HASH_REGISTRY_ADDRESS,
    onLogs: (logs) => {
      logs.forEach((log) => {
        const args = log.args as {
          dataHash?: string;
          isValid?: boolean;
        };
        if (args.dataHash) {
          if (args.isValid) {
            toast.success(`🛡️ Hash verified on-chain: ${formatHash(args.dataHash)}`, {
              duration: 4000,
            });
          } else {
            toast.error(`🚨 Hash verification failed: ${formatHash(args.dataHash)}`, {
              duration: 6000,
            });
          }
          queryClient.invalidateQueries({ queryKey: recordKeys.alerts() });
        }
      });
    },
    onError: (error) => {
      console.error('Contract event error (HashVerified):', error);
    },
  });

  // Watch HashRevoked events
  useWatchContractEvent({
    address: HASH_REGISTRY_ADDRESS,
    abi: HASH_REGISTRY_EVENTS_ABI,
    eventName: 'HashRevoked',
    enabled: !!HASH_REGISTRY_ADDRESS,
    onLogs: (logs) => {
      logs.forEach((log) => {
        const args = log.args as {
          dataHash?: string;
        };
        if (args.dataHash) {
          toast(`Hash revoked: ${formatHash(args.dataHash)}`, {
            duration: 4000,
            icon: '🗑️',
          });
          queryClient.invalidateQueries({ queryKey: recordKeys.lists() });
          queryClient.invalidateQueries({ queryKey: recordKeys.stats() });
        }
      });
    },
    onError: (error) => {
      console.error('Contract event error (HashRevoked):', error);
    },
  });
}
