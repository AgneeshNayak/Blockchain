// =============================================================================
// ChainProof - Providers setup
// Wraps the app in Wagmi, React Query, and RainbowKit providers
// =============================================================================

'use client';

import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RainbowKitProvider, darkTheme } from '@rainbow-me/rainbowkit';
import { WagmiProvider } from 'wagmi';
import { walletConnectEnabled } from '@/lib/app-config';
import { wagmiConfig } from '@/lib/wagmi.config';
import '@rainbow-me/rainbowkit/styles.css';

const queryClient = new QueryClient();

export function Providers({ children }: { children: ReactNode }) {
  const content = walletConnectEnabled ? (
    <RainbowKitProvider
      theme={darkTheme({
        accentColor: '#7c3aed',
        accentColorForeground: 'white',
        borderRadius: 'medium',
        fontStack: 'system',
        overlayBlur: 'small',
      })}
    >
      {children}
    </RainbowKitProvider>
  ) : (
    children
  );

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>{content}</QueryClientProvider>
    </WagmiProvider>
  );
}
