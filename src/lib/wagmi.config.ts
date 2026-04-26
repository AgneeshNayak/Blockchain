// =============================================================================
// ChainProof - wagmi + RainbowKit Configuration
// Supports Sepolia (primary) and Polygon Mumbai (secondary)
// =============================================================================

'use client';

import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { createConfig, http } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { polygonMumbai, sepolia } from 'wagmi/chains';
import { walletConnectEnabled, walletConnectProjectId } from '@/lib/app-config';

const ALCHEMY_API_KEY = process.env.NEXT_PUBLIC_ALCHEMY_API_KEY || '';
const chains = [sepolia, polygonMumbai] as const;

const transports = {
  [sepolia.id]: http(
    ALCHEMY_API_KEY ? `https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}` : undefined
  ),
  [polygonMumbai.id]: http(
    ALCHEMY_API_KEY ? `https://polygon-mumbai.g.alchemy.com/v2/${ALCHEMY_API_KEY}` : undefined
  ),
};

export const wagmiConfig = walletConnectEnabled
  ? getDefaultConfig({
      appName: 'ChainProof - Data Integrity Checker',
      projectId: walletConnectProjectId,
      chains,
      transports,
      ssr: true,
    })
  : createConfig({
      chains,
      connectors: [injected()],
      transports,
      ssr: true,
    });
