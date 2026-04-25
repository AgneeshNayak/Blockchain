// =============================================================================
// ChainProof — useWebSocket Hook
// Socket.IO integration for real-time blockchain event updates
// =============================================================================

'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { io, type Socket } from 'socket.io-client';
import { useAuthStore } from '@/store/authStore';
import { useQueryClient } from '@tanstack/react-query';
import { recordKeys } from '@/hooks/useHashRecord';
import toast from 'react-hot-toast';
import type {
  SocketHashRegistered,
  SocketHashVerified,
  SocketTamperDetected,
  SocketStatusUpdate,
} from '@/types';

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'http://localhost:3001';

interface UseWebSocketReturn {
  isConnected: boolean;
  lastEvent: string | null;
}

/**
 * Real-time event hook using Socket.IO
 * Automatically connects/disconnects based on auth state
 * Handles hash:registered, hash:verified, hash:tampered, and status:update events
 */
export function useWebSocket(): UseWebSocketReturn {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [lastEvent, setLastEvent] = useState<string | null>(null);
  const { isAuthenticated } = useAuthStore();
  const queryClient = useQueryClient();

  // ─── Event Handlers ──────────────────────────────────────────────────

  const handleHashRegistered = useCallback(
    (data: SocketHashRegistered) => {
      setLastEvent('hash:registered');
      toast.success(`✅ Hash "${data.label}" confirmed on-chain!`, {
        duration: 5000,
        icon: '⛓️',
      });
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: recordKeys.lists() });
      queryClient.invalidateQueries({ queryKey: recordKeys.stats() });
      queryClient.invalidateQueries({ queryKey: recordKeys.detail(data.recordId) });
    },
    [queryClient]
  );

  const handleHashVerified = useCallback(
    (data: SocketHashVerified) => {
      setLastEvent('hash:verified');
      if (data.result === 'MATCH') {
        toast.success('✓ Verification complete — data integrity confirmed!', {
          duration: 4000,
          icon: '🛡️',
        });
      } else {
        toast.error('⚠️ Verification failed — potential tampering detected!', {
          duration: 6000,
          icon: '🚨',
        });
      }
      queryClient.invalidateQueries({ queryKey: recordKeys.detail(data.recordId) });
      queryClient.invalidateQueries({ queryKey: recordKeys.alerts() });
    },
    [queryClient]
  );

  const handleTamperDetected = useCallback(
    (data: SocketTamperDetected) => {
      setLastEvent('hash:tampered');
      toast.error(`🚨 TAMPER ALERT: "${data.recordLabel}" — ${data.details}`, {
        duration: 10000,
        icon: '⚠️',
      });
      queryClient.invalidateQueries({ queryKey: recordKeys.alerts() });
      queryClient.invalidateQueries({ queryKey: recordKeys.detail(data.recordId) });
    },
    [queryClient]
  );

  const handleStatusUpdate = useCallback(
    (data: SocketStatusUpdate) => {
      setLastEvent('status:update');
      toast(data.message, { duration: 3000, icon: 'ℹ️' });
      queryClient.invalidateQueries({ queryKey: recordKeys.detail(data.recordId) });
    },
    [queryClient]
  );

  // ─── Connection Management ───────────────────────────────────────────

  useEffect(() => {
    if (!isAuthenticated) {
      // Disconnect if not authenticated
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
        setIsConnected(false);
      }
      return;
    }

    // Create socket connection with JWT auth
    const token = typeof window !== 'undefined'
      ? sessionStorage.getItem('chainproof_access_token')
      : null;

    const socket = io(SOCKET_URL, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 30000,
      reconnectionAttempts: Infinity,
    });

    socketRef.current = socket;

    // Connection events
    socket.on('connect', () => {
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    socket.on('connect_error', () => {
      setIsConnected(false);
    });

    // Business events
    socket.on('hash:registered', handleHashRegistered);
    socket.on('hash:verified', handleHashVerified);
    socket.on('hash:tampered', handleTamperDetected);
    socket.on('status:update', handleStatusUpdate);

    return () => {
      socket.off('hash:registered', handleHashRegistered);
      socket.off('hash:verified', handleHashVerified);
      socket.off('hash:tampered', handleTamperDetected);
      socket.off('status:update', handleStatusUpdate);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [isAuthenticated, handleHashRegistered, handleHashVerified, handleTamperDetected, handleStatusUpdate]);

  return { isConnected, lastEvent };
}
