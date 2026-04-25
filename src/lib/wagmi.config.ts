// =============================================================================
// ChainProof — wagmi + RainbowKit Configuration
// Supports Sepolia (primary) and Polygon Mumbai (secondary)
// =============================================================================

'use client';

import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { http } from 'wagmi';
import { sepolia, polygonMumbai } from 'wagmi/chains';

const ALCHEMY_API_KEY = process.env.NEXT_PUBLIC_ALCHEMY_API_KEY || '';
const WALLETCONNECT_PROJECT_ID = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'demo-project-id';

/**
 * wagmi configuration with RainbowKit defaults
 * Supports Sepolia (primary) and Polygon Mumbai (secondary)
 */
export const wagmiConfig = getDefaultConfig({
  appName: 'ChainProof — Data Integrity Checker',
  projectId: WALLETCONNECT_PROJECT_ID,
  chains: [sepolia, polygonMumbai],
  transports: {
    [sepolia.id]: http(
      ALCHEMY_API_KEY
        ? `https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}`
        : undefined
    ),
    [polygonMumbai.id]: http(
      ALCHEMY_API_KEY
        ? `https://polygon-mumbai.g.alchemy.com/v2/${ALCHEMY_API_KEY}`
        : undefined
    ),
  },
  ssr: true,
});
